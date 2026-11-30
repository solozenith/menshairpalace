import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { JsonLd } from "./json-ld";
import { homeSchema, pageMetadata } from "./seo";
import { ServicesSection } from "./services-section";
import { ShopMap } from "./shop-map";
import { shop, shopHours } from "./site-data";
import { AppointmentLink, SocialLinks } from "./site-links";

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
        <div className="hero-badge"><Icon name="sparkles" size={12} /> 15+ Years of Excellence</div>
        <h1 id="hero-title">Elevate Your Look</h1>
        <p>Premium grooming experiences tailored exclusively for men. Sharp fades, clean shaves, and bold new looks await.</p>
        <div className="button-row">
          <AppointmentLink />
          <Link className="button button--large button--outline-on-dark hero-services" href="/services">View Services</Link>
        </div>
      </div>
      <p className="hero-caption">Camp Hill&apos;s Premier Barbershop</p>
    </section>
  );
}

function Location() {
  return (
    <section className="section location" id="location" aria-labelledby="location-title">
      <div className="container">
        <div className="section-intro">
          <h2 className="section-title" id="location-title">Visit Us</h2>
          <p>Located in Camp Hill, PA. Walk-ins welcome, appointments recommended.</p>
        </div>
        <div className="location-grid">
          <div className="card waiting-area">
            <Image src="/images/waiting-area.webp" alt="Men's Hair Palace waiting area" fill quality={85}
              sizes="(min-width: 1024px) 912px, calc(100vw - 48px)" />
          </div>
          <div className="location-details">
            <div className="card info-card">
              <h3><Icon name="pin" size={20} /> Location</h3>
              <address>
                {shop.street}<br />
                {shop.city}
              </address>
              <a className="button button--small button--outline" href={shop.directions} target="_blank" rel="noopener noreferrer">
                Get Directions <Icon name="chevron" />
              </a>
              <ShopMap />
            </div>
            <div className="card info-card">
              <h3><Icon name="clock" size={20} /> Hours</h3>
              <dl className="hours">
                {shopHours.map(([day, hours]) => (
                  <div key={day} className="hours-row">
                    <dt>{day}</dt><dd className={hours ? undefined : "closed"}>{hours?.label ?? "Closed"}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card info-card contact-card">
              <h3>Contact</h3>
              <a className="contact-phone" href={shop.phoneLink}><Icon name="phone" size={20} /> {shop.phone}</a>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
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
          <a className="button button--large button--outline-on-dark callout-phone" href={shop.phoneLink}>
            <Icon name="phone" /> Call Us
          </a>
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
      <Location />
      <AppointmentCallout />
    </>
  );
}
