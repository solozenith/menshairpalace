import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { Icon } from "../icons";
import { pageMetadata } from "../seo";
import { ShopMap } from "../shop-map";
import { contactLink, shop } from "../site-data";
import { AppointmentLink } from "../site-links";
import { ContactForm } from "./contact-form";

export const metadata = pageMetadata({
  title: contactLink.label,
  description: `Contact ${shop.name} in Camp Hill, PA, or sign up for optional appointment text alerts.`,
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
          <p className="page-deck">Send {shop.name} a question or sign up for optional appointment text alerts.</p>
        </header>
        <div className="contact-layout">
          <ContactForm key={typeof submission === "string" ? submission : undefined} submission={submission} />
          <aside className="card contact-details" aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Call or visit the shop</h2>
            <a className="contact-phone" href={shop.phoneLink}><Icon name="phone" size={20} /> {shop.phone}</a>
            <address>{shop.street}<br />{shop.city}</address>
            <Link className="text-link" href="/#location">Location &amp; hours</Link>
            <ShopMap />
            <p>To book an appointment, use our online scheduler or call the shop. The contact form does not reserve an appointment.</p>
            <AppointmentLink />
          </aside>
        </div>
      </div>
    </div>
  );
}
