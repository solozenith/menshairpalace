import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { JsonLd } from "./json-ld";
import { LocationSection } from "./location-section";
import { homeSchema, pageMetadata } from "./seo";
import { ServicesSection } from "./services-section";
import { shop, shopPhoneNumbers, stylistsLink } from "./site-data";
import { AppointmentLink } from "./site-links";

export const metadata = pageMetadata({
  title: "Barbershop in Camp Hill, PA",
  description: "Men's Hair Palace is a Camp Hill, PA barbershop for men's haircuts, fades, beard trims, hot towel shaves, and color. Check our hours or book an appointment.",
  path: "/",
});

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <Image className="hero-photo" src="/images/storefront.webp" alt="" fill preload quality={85}
        sizes="(max-aspect-ratio: 4/3) 134vh, 100vw" />
      <div className="hero-content">
        <div className="hero-badge">15+ Years of Excellence</div>
        <h1 id="hero-title">Elevate Your Look</h1>
        <p>Premium grooming experiences tailored exclusively for men. Sharp fades, clean shaves, and bold new looks await.</p>
        <div className="button-row">
          <AppointmentLink />
          <a className="button button--large button--light hero-call" href={shop.phones.bookings.href}>
            Call Now to Book <Icon name="phone" size={16} />
          </a>
          <Link className="button button--large button--outline-on-dark hero-services" href="/services">View Services</Link>
        </div>
      </div>
      <div className="hero-links">
        <Link className="hero-stylists" href={stylistsLink.href}>
          <span className="hero-portraits" aria-hidden="true">
            {["left", "center", "right"].map((position) => (
              <span key={position}>
                <Image src="/images/stylists/team-portrait.jpeg" width={150} height={100} alt="" />
              </span>
            ))}
          </span>
          Meet Our Stylists <Icon name="arrow" size={18} />
        </Link>
        <a className="hero-booking" href={shop.phones.bookings.href}>
          Call us for booking
          <span><Icon name="phone" /> {shop.phones.bookings.number}</span>
        </a>
      </div>
      <p className="hero-caption">Camp Hill&apos;s Premier Barbershop</p>
    </section>
  );
}

function AppointmentCallout() {
  return (
    <section className="section callout" aria-labelledby="callout-title">
      <div className="callout-content">
        <h2 className="section-title" id="callout-title">Ready for your best look?</h2>
        <p>Book your appointment today and experience the Men&apos;s Hair Palace difference.</p>
        <div className="button-row">
          <AppointmentLink light />
          {shopPhoneNumbers.map(({ purpose, number, href }) => (
            <a className="button button--large button--outline-on-dark callout-phone" href={href} key={purpose}>
              <span>For {purpose}:<span className="callout-phone-number"><Icon name="phone" size={16} /> {number}</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <ServicesSection />
      <section className="section google-reviews" aria-labelledby="google-reviews-title">
        <div className="container">
          <h2 className="section-title" id="google-reviews-title">Google Reviews</h2>
          <p className="google-reviews-rating">
            <Icon name="star" size={22} />
            <strong>{shop.googleReviews.rating} out of 5</strong>
            <span aria-hidden="true">&middot;</span>
            <span>{shop.googleReviews.count} reviews</span>
          </p>
          <div className="button-row">
            <a className="button button--large button--dark" href={shop.directions}>Read Reviews on Google</a>
            <a className="button button--large button--outline" href={shop.googleReviews.writeUrl}>Write a Review</a>
          </div>
        </div>
      </section>
      <LocationSection />
      <AppointmentCallout />
    </>
  );
}
