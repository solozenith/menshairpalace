import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { privacyLink, shop } from "../site-data";

export const metadata = pageMetadata({
  title: privacyLink.label,
  description: `How ${shop.name} handles contact information.`,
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
            <p className="page-deck">How we handle the information you provide on this site.</p>
          </header>
          <div className="prose">
            <section>
              <h2>Information we collect and use</h2>
              <p>When you use our contact form, we collect your name, email address, and any phone number or message you provide. We use this information to respond to your inquiry and help with your appointments.</p>
            </section>
            <section>
              <h2>Contact form delivery</h2>
              <p>Our messaging provider processes your submission to deliver it to the shop owner by email or text message. The form does not subscribe you to text alerts or send you an automatic receipt. We do not share your mobile information for marketing or promotional purposes.</p>
            </section>
            <section>
              <h2>Service providers and external sites</h2>
              <p>Service providers may process information on our behalf to host the site, receive inquiries, or support appointments. We link to BookedBy for scheduling and use Google Maps to show our location. Those services handle information you provide to them or that they collect when you use them under their own privacy policies.</p>
            </section>
            <section>
              <h2>Retention and your choices</h2>
              <p>We keep contact records as needed to respond to inquiries, manage appointments, and meet legal requirements. You can use the contact details below to ask about, correct, or request deletion of your information.</p>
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
