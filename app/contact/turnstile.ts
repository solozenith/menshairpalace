import "server-only";

export function getTurnstileConfig() {
  const siteKey = process.env.TURNSTILE_SITE_KEY?.trim();
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  return siteKey && secretKey ? { siteKey, secretKey } : null;
}

export async function verifyTurnstile(form: FormData, expectedAction: "contact" | "application") {
  const config = getTurnstileConfig();
  if (!config) return "unavailable";

  const tokens = form.getAll("cf-turnstile-response");
  const token = tokens[0];
  if (tokens.length !== 1 || typeof token !== "string" || !token.trim() || token.length > 2048) return "invalid";

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: config.secretKey, response: token }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return "unavailable";

    const result = await response.json();
    // Cloudflare's test keys omit the action on successful verification.
    if (result.success !== true || (result.action !== undefined && result.action !== expectedAction)) return "invalid";
    return "verified";
  } catch {
    return "unavailable";
  }
}
