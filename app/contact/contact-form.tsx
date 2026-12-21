"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { resumeFileError, resumeSizeError } from "../careers/resume";
import { legalLinks, privacyLink, shop, shopPhoneText } from "../site-data";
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
};

export function ContactForm({ submission, jobSlug }: ContactFormProps) {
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const body = new FormData(form);
    setPending(true);
    setState({ status: "idle" });
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      if (application && response.status === 413) {
        setState({ status: "error", message: resumeSizeError });
        return;
      }
      const result: ContactState = await response.json();
      if (response.ok ? result.status !== "success" : result.status !== "error") {
        throw new Error("Unexpected contact response");
      }
      setState(result);
    } catch {
      setState({ status: "error", message: submissionError });
    } finally {
      setPending(false);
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
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={({ currentTarget }) => {
                  const file = currentTarget.files?.[0];
                  currentTarget.setCustomValidity(file ? resumeFileError(file) : "");
                  if (file) currentTarget.reportValidity();
                }} />
              <small id="resume-hint">PDF or Word (.docx), up to 5 MB.</small>
            </div>
          ) : (
            <div className="contact-field">
              <label htmlFor="contact-message">Message <span>(optional)</span></label>
              <textarea id="contact-message" name="message" rows={4} maxLength={2000}
                value={message} onChange={(event) => setMessage(event.target.value)} />
            </div>
          )}
          {application ? (
            <small>Sent to the shop by email. <Link className="text-link" href={privacyLink.href}>{privacyLink.label}</Link></small>
          ) : (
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
          {state.status === "error" && <p ref={revealFeedback} className="contact-error" role="alert">{state.message}</p>}
          <button type="submit" className="button button--dark">{pending ? "Sending..." : application ? "Submit application" : "Submit"}</button>
        </fieldset>
      )}
      <div role="status">
        {state.status === "success" && <p ref={revealFeedback}>Thank you. Your {application ? "application" : "message"} was sent.</p>}
      </div>
    </form>
  );
}
