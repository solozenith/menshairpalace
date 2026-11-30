import { randomUUID } from "node:crypto";
import { realpath, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, sep } from "node:path";
import { absoluteUrl } from "../../seo";
import { contactLink, shop } from "../../site-data";
import { smsConsentText, smsProgram } from "../../sms";

const recentConfirmations = new Map<string, number>();
let confirmationWindowStart = 0;
let confirmationsInWindow = 0;

type ContactResult =
  | { status: "success"; notice?: string }
  | { status: "error"; message: string };

export async function POST(request: Request) {
  const respond = (result: ContactResult, status = 200) => {
    const headers = { "Cache-Control": "no-store", Vary: "Accept" };
    if (request.headers.get("accept")?.includes("text/html")) {
      const submission = result.status === "error" ? "error" : result.notice ? "unconfirmed" : "saved";
      return new Response(null, {
        status: 303,
        headers: { ...headers, Location: `${contactLink.href}?submission=${submission}` },
      });
    }
    return Response.json(result, { status, headers });
  };
  const fail = (message: string, status = 400) => respond({ status: "error", message }, status);

  // Preserve the cross-origin submission check when the app is behind a proxy.
  const origin = request.headers.get("origin");
  const host = (request.headers.get("x-forwarded-host")?.split(",")[0].trim() ||
    request.headers.get("host"))?.toLowerCase();
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
    (origin !== null && (!host || !URL.canParse(origin) || new URL(origin).host !== host))) {
    return fail("Submit the form from the contact page.", 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  const mediaType = contentType.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "multipart/form-data" && mediaType !== "application/x-www-form-urlencoded") {
    return fail("Submit the contact form as form data.", 415);
  }
  if (!request.body) return fail("The form submission was empty.");

  // Cap the streamed body before parsing, even when Content-Length is absent.
  let bytes = 0;
  let oversized = false;
  const body = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      bytes += chunk.byteLength;
      if (bytes > 64 * 1024) {
        oversized = true;
        controller.error(new Error("Contact form body is too large"));
      } else {
        controller.enqueue(chunk);
      }
    },
  }));
  let formData: FormData;
  try {
    formData = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
  } catch {
    return oversized ? fail("The form submission is too large.", 413) : fail("We couldn't read the form submission.");
  }

  // The honeypot must be present exactly once and left empty.
  const reference = formData.getAll("contactReference");
  if (reference.length !== 1 || reference[0] !== "") {
    return fail(`We couldn't submit the form. Refresh the page and try again, or call us at ${shop.phone}.`);
  }

  const readField = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };

  const name = readField("name");
  const email = readField("email");
  const phone = readField("phone");
  const message = readField("message");
  const consent = formData.getAll("smsOptIn");
  const optedIn = consent.length === 1 && consent[0] === "yes";

  if (!name || name.length > 100) {
    return fail("Enter your full name (up to 100 characters).");
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Enter a valid email address.");
  }
  if (message.length > 2000) {
    return fail("Keep your message to 2,000 characters or fewer.");
  }
  if (optedIn && !phone) {
    return fail("Enter your mobile number to sign up for SMS alerts, or leave the box unchecked.");
  }

  const digits = phone.replace(/\D/g, "");
  const hasCountryCode = digits.length === 11 && digits.startsWith("1");
  const nationalNumber = hasCountryCode ? digits.slice(1) : digits;
  if (phone && (phone.length > 32 || !/^\+?[\d ().-]+$/.test(phone) ||
    !/^[2-9]\d{2}[2-9]\d{6}$/.test(nationalNumber) || (phone.startsWith("+") && !hasCountryCode))) {
    return fail("Enter a 10-digit U.S. phone number, with or without the +1 country code.");
  }

  const normalizedPhone = phone ? `+1${nationalNumber}` : null;
  const directory = process.env.FORM_SUBMISSIONS_DIR?.trim();

  // Retain the inquiry and exact consent disclosure before requesting any messages.
  try {
    if (!directory || !isAbsolute(directory)) throw new Error("Private submission directory required");
    const storage = await realpath(directory);
    const fromApp = relative(await realpath(process.cwd()), storage);
    if (!isAbsolute(fromApp) && fromApp.split(sep)[0] !== "..") {
      throw new Error("Submission directory must be outside the app");
    }

    await writeFile(join(storage, `${randomUUID()}.json`), JSON.stringify({
      name,
      email,
      phone: normalizedPhone,
      message: message || null,
      source: absoluteUrl(contactLink.href),
      submittedAt: new Date().toISOString(),
      smsConsent: optedIn ? { method: "web-form-checkbox", disclosure: smsConsentText } : null,
    }) + "\n", { flag: "wx", mode: 0o600, flush: true });
  } catch {
    console.error("Contact submission storage is unavailable. No confirmations were sent.");
    return fail(`We couldn't save your submission. Please try again or call us at ${shop.phone}.`, 503);
  }

  const firstName = name.match(/^[\p{L}\p{M}'\u2019-]{1,40}(?=\s|$)/u)?.[0] ?? "there";
  const sendSms = process.env.FORM_SEND_SMS?.trim().toLowerCase() === "true";
  const sendEmail = process.env.FORM_SEND_EMAIL?.trim().toLowerCase() === "true";
  const smsBody = process.env.FORM_SMS_BODY?.trim() || "Hi @@firstName@@, you're signed up for appointment alerts.";
  const messages = [
    sendSms && optedIn && normalizedPhone ? {
      channel: "sms",
      body: `${shop.name}: ${smsBody} ${smsProgram.frequency} ${smsProgram.rates} ${smsProgram.replyInstructions}`,
      recipients: [{ phone: normalizedPhone, firstName }],
    } : null,
    sendEmail ? {
      channel: "email",
      subject: process.env.FORM_EMAIL_SUBJECT?.trim() || `${shop.name} received your submission`,
      textBody: process.env.FORM_EMAIL_TEXT_BODY?.trim() || "Hi @@firstName@@, we received your submission. This is not an appointment confirmation.",
      recipients: [{ email, firstName }],
    } : null,
  ].filter((payload) => payload !== null);

  // Suppress repeated confirmations without dropping legitimate inquiries.
  const now = Date.now();
  if (now - confirmationWindowStart >= 60_000) {
    confirmationWindowStart = now;
    confirmationsInWindow = 0;
    for (const [key, expires] of recentConfirmations) {
      if (expires <= now) recentConfirmations.delete(key);
    }
  }

  const apiKey = process.env.ZUDSA_API_KEY?.trim();
  const apiUrl = process.env.ZUDSA_API_URL?.trim() || "https://zudsa.com/api/v1/messages/send";
  const failed = (await Promise.all(messages.map(async (payload) => {
    const destination = payload.channel === "sms" ? normalizedPhone : email.toLowerCase();
    const key = `${payload.channel}:${destination}`;
    if (confirmationsInWindow >= 20 || (recentConfirmations.get(key) ?? 0) > now) return null;
    recentConfirmations.set(key, now + 5 * 60_000);
    confirmationsInWindow += 1;

    try {
      const url = new URL(apiUrl);
      if (!apiKey || url.protocol !== "https:" || url.username || url.password) {
        console.error("Zudsa confirmations require a server-side API key and HTTPS endpoint.");
      } else {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify(payload),
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(8000),
        });
        if (response.ok) return null;
        console.error(`Zudsa ${payload.channel} confirmation rejected (HTTP ${response.status}).`);
      }
    } catch {
      console.error(`Zudsa ${payload.channel} confirmation request failed.`);
    }
    return payload.channel === "sms" ? "text" : "email";
  }))).filter((channel) => channel !== null);

  return respond(failed.length > 0
    ? { status: "success", notice: `Your submission is saved, but we couldn't verify your confirmation by ${failed.join(" or ")} was sent.` }
    : { status: "success" });
}
