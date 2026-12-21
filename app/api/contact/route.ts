import { fileTypeFromBuffer } from "file-type";
import { getJob, jobPath } from "../../careers/jobs";
import { maxResumeBytes, resumeFileError, resumeFormat, resumeSizeError, resumeTypeError } from "../../careers/resume";
import { verifyTurnstile } from "../../contact/turnstile";
import { careersLink, contactLink, shop, shopPhoneText } from "../../site-data";
import { smsConsentText } from "../../sms";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let notificationWindowStart = 0;
let notificationsInWindow = 0;

type ContactResult = { status: "success" } | { status: "error"; message: string };

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const application = searchParams.get("form") === "application";
  const job = application ? getJob(searchParams.get("job") ?? "") : undefined;
  const page = application ? careersLink : contactLink;
  const callUs = application ? `call ${shop.phones.frontDesk.number}.` : `call us:\n\n${shopPhoneText}`;
  const respond = (result: ContactResult, status = 200) => {
    const headers = { "Cache-Control": "no-store", Vary: "Accept" };
    if (request.headers.get("accept")?.includes("text/html")) {
      const submission = result.status === "success" ? "sent" : "error";
      return new Response(null, {
        status: 303,
        headers: { ...headers, Location: job ? `${jobPath(job)}?submission=${submission}#apply` : `${page.href}?submission=${submission}` },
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
    return fail(`Submit the form from the ${page.label.toLowerCase()} page.`, 403);
  }
  if (application && !job) return fail("Select an open position on the careers page before applying.");

  const contentType = request.headers.get("content-type") ?? "";
  const mediaType = contentType.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "multipart/form-data" && mediaType !== "application/x-www-form-urlencoded") {
    return fail("Submit the form as form data.", 415);
  }
  if (!request.body) return fail("The form submission was empty.");

  // Cap the streamed body before parsing, even when Content-Length is absent.
  const canUpload = application && mediaType === "multipart/form-data";
  const maxBodyBytes = 64 * 1024 + (canUpload ? maxResumeBytes : 0);
  const tooLarge = () => fail(canUpload ? resumeSizeError : "The form submission is too large.", 413);
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return tooLarge();
  let bytes = 0;
  let oversized = false;
  const body = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      bytes += chunk.byteLength;
      if (bytes > maxBodyBytes) {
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
    return oversized ? tooLarge() : fail("We couldn't read the form submission.");
  }

  // The honeypot must be present exactly once and left empty.
  const reference = formData.getAll("contactReference");
  if (reference.length !== 1 || reference[0] !== "") {
    return fail(`We couldn't submit the form. Refresh the page and try again, or ${callUs}`);
  }

  const readField = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };

  const name = readField("name");
  const email = readField("email");
  const phone = readField("phone");
  for (const [field, value] of formData) {
    if (typeof value !== "string" && (!job || field !== "resume")) return fail("Unexpected file upload.");
  }
  const message = readField("message").replaceAll("\r\n", "\n");
  const consent = formData.getAll("smsOptIn");
  const optedIn = !application && consent.length === 1 && consent[0] === "yes";

  if (!name || name.length > 100) {
    return fail("Enter your full name (up to 100 characters).");
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    return fail("Enter a valid email address.");
  }
  if (!application && message.length > 2000) {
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

  const verification = await verifyTurnstile(formData, application ? "application" : "contact");
  if (verification === "unavailable") {
    return fail(`Verification is temporarily unavailable. Please try again later or ${callUs}`, 503);
  }
  if (verification !== "verified") return fail("Please complete the security check again and resubmit.");

  let attachments: { filename: string; type: string; content: string }[] | undefined;
  if (job) {
    const resumes = formData.getAll("resume");
    const file = resumes[0];
    if (resumes.length !== 1 || !(file instanceof File)) return fail("Attach one resume file.");
    const error = resumeFileError(file);
    if (error) return fail(error, file.size > maxResumeBytes ? 413 : 400);

    const content = Buffer.from(await file.arrayBuffer());
    const type = await fileTypeFromBuffer(content, { maxBufferSize: maxResumeBytes }).catch(() => undefined);
    if (!type || !resumeFormat(file.name)?.includes(type.mime)) return fail(resumeTypeError);
    attachments = [{ filename: `Resume.${type.ext}`, type: type.mime, content: content.toString("base64") }];
  }

  const sendSms = !application && process.env.FORM_SEND_SMS?.trim().toLowerCase() === "true";
  const sendEmail = process.env.FORM_SEND_EMAIL?.trim().toLowerCase() === "true";
  const receiverPhone = process.env.FORM_RECEIVER_PHONE?.trim() ?? "";
  const receiverEmail = process.env.FORM_RECEIVER_EMAIL?.trim() ?? "";
  const from = job ? process.env.RESUME_FROM_EMAIL?.trim() || undefined : undefined;
  const apiKey = process.env.ZUDSA_API_KEY?.trim();
  const apiUrl = process.env.ZUDSA_API_URL?.trim() || "https://zudsa.com/api/v1/messages/send";
  const url = URL.canParse(apiUrl) ? new URL(apiUrl) : null;
  const deliveryError = `We couldn't send your submission. Please try again or ${callUs}`;
  if ((!sendSms && !sendEmail) || !apiKey || !url || url.protocol !== "https:" || url.username || url.password ||
    (sendSms && !/^\+[1-9]\d{7,14}$/.test(receiverPhone)) ||
    (from && (from.length > 254 || !emailPattern.test(from))) ||
    (sendEmail && (receiverEmail.length > 254 || !emailPattern.test(receiverEmail)))) {
    console.error("Check the form notification channels, sender, owner recipients, and Zudsa credentials.");
    return fail(deliveryError, 503);
  }

  const sender = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone ? `+1${nationalNumber}` : "Not provided"}`,
  ].join("\n");
  const details = job ? [
    `Position: ${job.title} (${job.location})`,
    sender,
    "\nResume attached.",
  ].join("\n") : [
    optedIn
      ? `SMS alerts: Opted in via the ${contactLink.href} checkbox at ${new Date().toISOString()}`
      : "SMS alerts: No consent given on this submission",
    sender,
    `Message: ${message || "Not provided"}`,
  ].join("\n");
  const subject = job ? `${job.title} application | ${shop.name}` : `New ${shop.name} contact submission`;
  const textBody = optedIn ? `SMS consent disclosure: ${smsConsentText}\n\n${details}` : details;
  const messages = [
    sendSms ? {
      channel: "sms",
      body: `${subject}\n\n${details}`,
      recipients: [{ phone: receiverPhone }],
    } : null,
    sendEmail ? {
      channel: "email",
      from,
      subject,
      textBody,
      htmlBody: job ? undefined : `<div>${textBody
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replace(/\r\n?|\n/g, "<br>")}</div>`,
      recipients: [{ email: receiverEmail }],
      attachments,
    } : null,
  ].filter((payload) => payload !== null);

  const now = Date.now();
  if (now - notificationWindowStart >= 60_000) {
    notificationWindowStart = now;
    notificationsInWindow = 0;
  }
  if (notificationsInWindow + messages.length > 20) {
    return fail(`We're receiving too many submissions right now. Please wait a minute or ${callUs}`, 429);
  }
  notificationsInWindow += messages.length;

  const accepted = await Promise.all(messages.map(async (payload) => {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(payload),
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(attachments ? 30000 : 8000),
      });
      if (response.ok) return true;
      console.error(`Zudsa ${payload.channel} owner notification rejected (HTTP ${response.status}).`);
    } catch {
      console.error(`Zudsa ${payload.channel} owner notification request failed.`);
    }
    return false;
  }));

  return accepted.some(Boolean) ? respond({ status: "success" }) : fail(deliveryError, 502);
}
