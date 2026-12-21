import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { Icon } from "../icons";
import { pageMetadata } from "../seo";
import { ShopMap } from "../shop-map";
import { contactLink, locationLink, shop } from "../site-data";
import { AppointmentLink, ShopPhoneLinks } from "../site-links";
import { ContactForm } from "./contact-form";
import { getTurnstileConfig } from "./turnstile";

export const metadata = pageMetadata({
  title: contactLink.label,
  description: `Send a message to ${shop.name} in Camp Hill, PA.`,
  path: contactLink.href,
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ submission?: string | string[] }> }) {
  const { submission } = await searchParams;
  return (
    <div className="interior">
      <div className="container">
        <Breadcrumbs items={[contactLink]} />
        <header className="page-intro">
          <p className="eyebrow">{shop.locality}, {shop.region}</p>
          <h1 className="page-title">Contact Us</h1>
          <p className="page-deck">Send {shop.name} a question or get in touch with the shop.</p>
        </header>
        <div className="contact-layout">
          <ContactForm key={typeof submission === "string" ? submission : undefined} submission={submission}
            siteKey={getTurnstileConfig()?.siteKey} />
          <aside className="card contact-details" aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Call or visit the shop</h2>
            <ShopPhoneLinks />
            <address>{shop.street}<br />{shop.city}</address>
            <Link className="text-link" href={locationLink.href}>Location &amp; hours</Link>
            <ShopMap />
            <p>To book an appointment, use our online scheduler or call the shop. The contact form does not reserve an appointment.</p>
            <AppointmentLink />
            <a className="button button--large button--outline" href={shop.phones.bookings.href}>
              Call for booking <Icon name="phone" />
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
