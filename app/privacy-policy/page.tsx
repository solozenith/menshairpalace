import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { privacyLink, shop, termsLink } from "../site-data";
import { smsProgram } from "../sms";

export const metadata = pageMetadata({
  title: privacyLink.label,
  description: `How ${shop.name} handles contact information and appointment SMS consent.`,
  path: privacyLink.href,
});

export default function PrivacyPolicyPage() {
  return (
    <div className="interior">
      <div className="article-container">
        <Breadcrumbs items={[privacyLink]} />
        <article>
          <header className="page-intro">
            <p className="eyebrow">{shop.name}</p>
            <h1 className="page-title">{privacyLink.label}</h1>
            <p className="page-deck">How we handle the information you provide on this site and through our appointment text program.</p>
          </header>
          <div className="prose">
            <section>
              <h2>Information we collect and use</h2>
              <p>When you use our contact form, we collect your name, email address, and any phone number or message you provide. We use this information to respond to your inquiry and help with your appointments. We may email you a receipt for your submission.</p>
              <p>If you opt in to SMS, we record the mobile number you provide, the date and source of your opt-in, and the consent language you saw. We use your mobile number to confirm enrollment, send non-promotional {smsProgram.purpose}, and honor your messaging preferences.</p>
            </section>
            <section>
              <h2>Mobile information and SMS consent</h2>
              <p><strong>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</strong> We do not sell, rent, or share SMS opt-in data or consent with third parties or affiliates. Our messaging provider and carriers may process the contact details needed to send messages and honor opt-outs on our behalf, not for their own use.</p>
              <p>{smsProgram.frequency} {smsProgram.rates} Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for help. {smsProgram.optional} See our <Link className="text-link" href={termsLink.href}>{termsLink.label}</Link> for details.</p>
            </section>
            <section>
              <h2>Service providers and external sites</h2>
              <p>Service providers may process information on our behalf to host the site, receive inquiries, or support appointments. This does not permit them to use mobile information or SMS consent for marketing. We link to BookedBy for scheduling and use Google Maps to show our location. Those services handle information you provide to them or that they collect when you use them under their own privacy policies.</p>
            </section>
            <section>
              <h2>Retention and your choices</h2>
              <p>We keep contact and consent records as needed to respond to inquiries, manage appointments, honor opt-outs, and meet legal requirements. You can use the contact details below to ask about, correct, or request deletion of your information.</p>
            </section>
            <section>
              <h2>Contact us</h2>
              <p>For privacy questions, call <a className="text-link" href={shop.phoneLink}>{shop.phone}</a> or write to {shop.name}, {shop.street}, {shop.city}.</p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
