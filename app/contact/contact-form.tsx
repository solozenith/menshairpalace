"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { contactLink, legalLinks } from "../site-data";
import { smsConsentText } from "../sms";
import { submitContact } from "./actions";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, { status: "idle" }, contactLink.href);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [smsOptIn, setSmsOptIn] = useState(false);

  return (
    <form className="card contact-form" action={formAction} aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading">Send us a message</h2>
      {state.status !== "success" && (
        <fieldset className="contact-fields" disabled={pending}>
          <div className="contact-field-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Full name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required
                value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required
                aria-describedby="contact-email-hint" value={email} onChange={(event) => setEmail(event.target.value)} />
              <p id="contact-email-hint">We may email you a receipt for this submission.</p>
            </div>
          </div>
          <div className="contact-field">
            <label htmlFor="contact-phone-number">Mobile phone <span>{smsOptIn ? "(required for SMS alerts)" : "(optional)"}</span></label>
            <input id="contact-phone-number" name="phone" type="tel" autoComplete="tel" maxLength={32}
              required={smsOptIn} aria-describedby="contact-phone-hint"
              value={phone} onChange={(event) => setPhone(event.target.value)} />
            <p id="contact-phone-hint">For SMS alerts, enter a U.S. mobile number that you use.</p>
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">Message <span>(optional)</span></label>
            <textarea id="contact-message" name="message" rows={4} maxLength={2000}
              value={message} onChange={(event) => setMessage(event.target.value)} />
          </div>
          <div className="sms-consent">
            <div className="sms-option">
              <input id="sms-opt-in" name="smsOptIn" type="checkbox" value="yes" checked={smsOptIn}
                onChange={(event) => setSmsOptIn(event.target.checked)} aria-describedby="sms-disclosure" />
              <label htmlFor="sms-opt-in">Would you like SMS alerts? <span>(optional)</span></label>
            </div>
            <p id="sms-disclosure">{smsConsentText}</p>
            <div className="sms-policy-links">
              {legalLinks.map(({ href, label }) => <Link className="text-link" href={href} key={href}>{label}</Link>)}
            </div>
          </div>
          {state.status === "error" && <p className="contact-error" role="alert">{state.message}</p>}
          <button type="submit" className="button button--dark">{pending ? "Sending..." : "Submit"}</button>
        </fieldset>
      )}
      <div role="status">
        {state.status === "success" && (
          <>
            <p>Thank you. We received your submission.</p>
            {state.notice && <p>{state.notice}</p>}
          </>
        )}
      </div>
    </form>
  );
}
