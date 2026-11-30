import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { privacyLink, shop, termsLink } from "../site-data";

export const metadata = pageMetadata({
  title: termsLink.label,
  description: `Website and appointment terms for ${shop.name}.`,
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
            <p className="page-deck">These terms cover use of this website and booking appointments.</p>
          </header>
          <div className="prose">
            <section>
              <h2>Website use and appointments</h2>
              <p>Please provide accurate information when you contact us. Sending a contact form does not book, confirm, change, or cancel an appointment. To schedule a visit, use our <a className="text-link" href={shop.booking}>online scheduler</a> or call the shop. Follow the instructions provided when you book to change or cancel your appointment.</p>
            </section>
            <section>
              <h2>Privacy and support</h2>
              <p>Our <Link className="text-link" href={privacyLink.href}>{privacyLink.label}</Link> explains how we handle contact information. For questions about these terms or your appointment, call <a className="text-link" href={shop.phoneLink}>{shop.phone}</a>.</p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
