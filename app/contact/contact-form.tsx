"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { resumeAccept, resumeFileError, resumeSizeError } from "../careers/resume";
import { legalLinks, shop, shopPhoneText } from "../site-data";
import { smsConsentText } from "../sms";

type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

function revealFeedback(notice: HTMLParagraphElement | null) {
  if (!notice) return;
  // A long form can collapse above the fixed header after submission.
  const { top, bottom } = notice.getBoundingClientRect();
  if (top < 100 || bottom > window.innerHeight - 80) notice.scrollIntoView({ block: "center" });
}

type ContactFormProps = {
  submission?: string | string[];
  jobSlug?: string;
  siteKey: string | undefined;
};

export function ContactForm({ submission, jobSlug, siteKey }: ContactFormProps) {
  const application = jobSlug !== undefined;
  const action = application ? `/api/contact?form=application&job=${encodeURIComponent(jobSlug)}` : "/api/contact";
  const submissionError = application
    ? `We couldn't submit your application. Please try again or call ${shop.phones.frontDesk.number}.`
    : `We couldn't submit the form. Please check your details and try again, or call us:\n\n${shopPhoneText}`;
  const [state, setState] = useState<ContactState>(() => {
    if (submission === "sent") return { status: "success" };
    if (submission === "error") return { status: "error", message: submissionError };
    return { status: "idle" };
  });
  const [pending, setPending] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [smsOptIn, setSmsOptIn] = useState(false);
  const turnstile = useRef<TurnstileInstance>(null);
  const widgetContainer = useRef<HTMLDivElement>(null);
  const [widgetSize, setWidgetSize] = useState<"compact" | "flexible">();
  const [verification, setVerification] = useState<"waiting" | "verified" | "error">("waiting");

  useEffect(() => {
    const container = widgetContainer.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidgetSize(entry.contentRect.width < 300 ? "compact" : "flexible");
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || verification !== "verified") return;

    const form = event.currentTarget;
    const body = new FormData(form);
    setPending(true);
    setState({ status: "idle" });
    let result: ContactState;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      result = application && response.status === 413
        ? { status: "error", message: resumeSizeError }
        : await response.json();
      if (response.ok ? result.status !== "success" : result.status !== "error") {
        throw new Error("Unexpected contact response");
      }
    } catch {
      result = { status: "error", message: submissionError };
    }
    setState(result);
    setPending(false);
    if (result.status === "error") {
      // The server may already have redeemed the single-use token.
      setVerification("waiting");
      turnstile.current?.reset();
    }
  }

  return (
    <form className="card contact-form" action={action} method="post" encType={application ? "multipart/form-data" : undefined}
      onSubmit={handleSubmit} aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading">{application ? "Apply for this role" : "Send us a message"}</h2>
      {state.status !== "success" && (
        <fieldset className="contact-fields" disabled={pending}>
          <div hidden>
            <label htmlFor="contact-reference">Leave this field empty</label>
            <input id="contact-reference" name="contactReference" type="text" autoComplete="new-password" />
          </div>
          <div className="contact-field-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Full name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required
                value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required
                value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
          </div>
          <div className="contact-field">
            <label htmlFor="contact-phone-number">Phone number <span>{smsOptIn ? "(required for SMS alerts)" : "(optional)"}</span></label>
            <input id="contact-phone-number" name="phone" type="tel" autoComplete="tel" maxLength={32}
              required={smsOptIn} value={phone} onChange={(event) => setPhone(event.target.value)} />
          </div>
          {application ? (
            <div className="contact-field">
              <label htmlFor="resume-file">Attach resume</label>
              <input id="resume-file" type="file" name="resume" required aria-describedby="resume-hint"
                accept={resumeAccept}
                onChange={({ currentTarget }) => {
                  const file = currentTarget.files?.[0];
                  currentTarget.setCustomValidity(file ? resumeFileError(file) : "");
                  if (file) currentTarget.reportValidity();
                }} />
              <small id="resume-hint">One file up to 5 MB: PDF, DOCX, JPG, PNG, WebP, GIF, HEIC/HEIF, AVIF, or TIFF.</small>
            </div>
          ) : (
            <div className="contact-field">
              <label htmlFor="contact-message">Message <span>(optional)</span></label>
              <textarea id="contact-message" name="message" rows={4} maxLength={2000}
                value={message} onChange={(event) => setMessage(event.target.value)} />
            </div>
          )}
          {!application && (
            <div className="sms-consent">
              <div className="sms-option">
                <input id="sms-opt-in" name="smsOptIn" type="checkbox" value="yes" checked={smsOptIn}
                  onChange={(event) => setSmsOptIn(event.target.checked)} aria-describedby="sms-disclosure" />
                <label htmlFor="sms-opt-in">Would you like SMS alerts? <span>(optional)</span></label>
              </div>
              <p id="sms-disclosure">{smsConsentText}</p>
              <div className="contact-policy-links">
                {legalLinks.map(({ href, label }) => <Link className="text-link" href={href} key={href}>{label}</Link>)}
              </div>
            </div>
          )}
          <div ref={widgetContainer} className="contact-verification">
            {siteKey && widgetSize && (
              <Turnstile ref={turnstile} siteKey={siteKey}
                options={{ action: application ? "application" : "contact", size: widgetSize, theme: "light" }}
                onWidgetLoad={() => setVerification("waiting")}
                onSuccess={() => setVerification("verified")}
                onExpire={() => setVerification("waiting")}
                onTimeout={() => setVerification("waiting")}
                onError={() => setVerification("error")}
                onUnsupported={() => setVerification("error")}
                scriptOptions={{ onError: () => setVerification("error") }} />
            )}
            {!siteKey || verification === "error" ? (
              <p className="contact-error" role="alert">The security check is unavailable. Please try again later or call <a className="text-link" href={shop.phones.frontDesk.href}>{shop.phones.frontDesk.number}</a>.</p>
            ) : <noscript>Enable JavaScript to complete the security check.</noscript>}
          </div>
          {state.status === "error" && <p ref={revealFeedback} className="contact-error" role="alert">{state.message}</p>}
          <button type="submit" className="button button--dark" disabled={pending || verification !== "verified"}>
            {pending ? "Sending..." : application ? "Submit application" : "Submit"}
          </button>
        </fieldset>
      )}
      <div role="status">
        {state.status === "success" && <p ref={revealFeedback}>Thank you. Your {application ? "application" : "message"} was sent.</p>}
      </div>
    </form>
  );
}
