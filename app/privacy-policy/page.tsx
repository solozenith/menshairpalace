import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { privacyLink, shop, termsLink } from "../site-data";
import { ShopPhoneLinks } from "../site-links";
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
              <p>When you use our contact form, we collect your name, email address, and any phone number or message you provide. We use this information to respond to your inquiry and help with your appointments.</p>
              <p>When you apply for a job, our messaging provider emails your name, email address, and any phone number you provide to the shop owner, with your resume attached. We use this information to review your application and contact you about the position.</p>
            </section>
            <section>
              <h2>Contact form delivery</h2>
              <p>Our messaging provider processes your submission on our behalf to deliver it to the shop owner by email or text message. Submitting the form does not send you an automatic text or email receipt.</p>
            </section>
            <section>
              <h2>Mobile information and SMS consent</h2>
              <p>If you select the optional SMS checkbox, your submission to the shop includes the mobile number you provide and when and how you opted in. We use this information to manage your messaging preference and to send non-promotional {smsProgram.purpose} to customers who opt in.</p>
              <p><strong>We do not share mobile information with third parties or affiliates for marketing or promotional purposes.</strong> We do not sell, rent, or share SMS opt-in data or consent for others&apos; use. Our service providers may process this information only on our behalf to deliver your submission or support the appointment text program.</p>
              <p>{smsProgram.frequency} {smsProgram.rates} {smsProgram.replies} {smsProgram.optional} See our <Link className="text-link" href={termsLink.href}>{termsLink.label}</Link> for details.</p>
            </section>
            <section>
              <h2>Service providers and external sites</h2>
              <p>We use Cloudflare Turnstile to protect our contact and job application forms from spam. Cloudflare processes browser and device information to check for automated submissions. See <a className="text-link" href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare&apos;s Turnstile Privacy Policy</a>.</p>
              <p>Service providers may process information on our behalf to host the site, receive inquiries, or support appointments. We link to BookedBy for scheduling and use Google Maps to show our location. Those services handle information you provide to them or that they collect when you use them under their own privacy policies.</p>
            </section>
            <section>
              <h2>Retention and your choices</h2>
              <p>We keep contact and consent records as needed to respond to inquiries, manage appointments, honor opt-outs, and meet legal requirements. You can use the contact details below to ask about, correct, or request deletion of your information.</p>
            </section>
            <section>
              <h2>Contact us</h2>
              <p>For privacy questions, call the front desk or write to {shop.name}, {shop.street}, {shop.city}.</p>
              <ShopPhoneLinks />
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
