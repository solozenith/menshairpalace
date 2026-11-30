import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { contactLink, privacyLink, shop, termsLink } from "../site-data";
import { ShopPhoneLinks } from "../site-links";
import { smsProgram } from "../sms";

export const metadata = pageMetadata({
  title: termsLink.label,
  description: `Website, appointment, and SMS program terms for ${shop.name}.`,
  path: termsLink.href,
});

export default function TermsOfServicePage() {
  return (
    <div className="interior">
      <div className="article-container">
        <Breadcrumbs items={[termsLink]} />
        <article>
          <header className="page-intro">
            <p className="eyebrow">{shop.name}</p>
            <h1 className="page-title">{termsLink.label}</h1>
            <p className="page-deck">These terms cover use of this website, booking appointments, and receiving optional appointment text alerts.</p>
          </header>
          <div className="prose">
            <section>
              <h2>Website use and appointments</h2>
              <p>Please provide accurate information when you contact us. Sending a contact form does not book, confirm, change, or cancel an appointment. To schedule a visit, use our <a className="text-link" href={shop.booking}>online scheduler</a> or call the shop. Follow the instructions provided when you book to change or cancel your appointment.</p>
            </section>
            <section>
              <h2>{shop.name} Appointment SMS Alerts</h2>
              <p>If you check the optional SMS box on our <Link className="text-link" href={contactLink.href}>contact form</Link> and submit it, you agree to receive {smsProgram.purpose} by text at the mobile number you provide. Only opt in with a mobile number you use. This program does not send promotional messages.</p>
              <p>{smsProgram.optional} Submitting the form does not send you an automatic text.</p>
              <ul>
                <li><strong>Frequency and rates:</strong> {smsProgram.frequency} {smsProgram.rates}</li>
                <li><strong>Opt out:</strong> Reply <strong>STOP</strong> to unsubscribe from appointment texts. You may receive a final message confirming your opt-out.</li>
                <li><strong>Help:</strong> Reply <strong>HELP</strong> to a program text or call the front desk listed under <a className="text-link" href="#privacy-and-support">Privacy and support</a>.</li>
                <li><strong>Delivery:</strong> Carriers are not liable for delayed or undelivered messages.</li>
              </ul>
            </section>
            <section>
              <h2 id="privacy-and-support">Privacy and support</h2>
              <p>Our <Link className="text-link" href={privacyLink.href}>{privacyLink.label}</Link> explains how we handle contact information and SMS consent. For questions about these terms, call the front desk. For appointments, call bookings.</p>
              <ShopPhoneLinks />
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
