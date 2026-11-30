import Image from "next/image";
import { Breadcrumbs } from "./breadcrumbs";
import { Icon } from "./icons";
import { ShopMap } from "./shop-map";
import { locationLink, shop, shopHours } from "./site-data";
import { SocialLinks } from "./site-links";

export function LocationSection({ standalone = false }: { standalone?: boolean }) {
  const SectionHeading = standalone ? "h1" : "h2";
  const CardHeading = standalone ? "h2" : "h3";

  return (
    <section className={standalone ? "interior location" : "section location"} id="location" aria-labelledby="location-title">
      <div className="container">
        {standalone && <Breadcrumbs items={[locationLink]} />}
        <div className="section-intro">
          <SectionHeading className="section-title" id="location-title">Visit Us</SectionHeading>
          <p>Located in Camp Hill, PA. Walk-ins welcome, appointments recommended.</p>
        </div>
        <div className="location-grid">
          <div className="card waiting-area">
            <Image src="/images/waiting-area.webp" alt="Men's Hair Palace waiting area" fill quality={85}
              sizes="(min-width: 1024px) 912px, calc(100vw - 48px)" />
          </div>
          <div className="location-details">
            <div className="card info-card">
              <CardHeading><Icon name="pin" size={20} /> Location</CardHeading>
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
              <CardHeading><Icon name="clock" size={20} /> Hours</CardHeading>
              <dl className="hours">
                {shopHours.map(([day, hours]) => (
                  <div key={day} className="hours-row">
                    <dt>{day}</dt><dd className={hours ? undefined : "closed"}>{hours?.label ?? "Closed"}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card info-card contact-card">
              <CardHeading>Contact</CardHeading>
              <a className="contact-phone" href={shop.phoneLink}><Icon name="phone" size={20} /> {shop.phone}</a>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
