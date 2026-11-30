import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "./breadcrumbs";
import { Icon } from "./icons";
import { services, shop } from "./site-data";

export function ServicesSection({ standalone = false }: { standalone?: boolean }) {
  const SectionHeading = standalone ? "h1" : "h2";
  const CardHeading = standalone ? "h2" : "h3";

  return (
    <section className={standalone ? "interior" : "section"} id="services" aria-labelledby="services-title">
      <div className="container">
        {standalone && <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />}
        <div className="section-intro">
          <SectionHeading className="section-title" id="services-title">Our Services</SectionHeading>
          <p>From classic cuts to modern styles, we offer comprehensive grooming services using premium products from Aveda and Paul Mitchell.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="card service-card" key={service.slug}>
              <div className="service-photo">
                <Image src={service.image} alt="" fill
                  sizes="(min-width: 1328px) 410px, (min-width: 1024px) calc((100vw - 96px) / 3), (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 48px)" />
              </div>
              <div className="service-body">
                <CardHeading><Link className="card-link" href={`/services/${service.slug}`} prefetch={false}>{service.name}</Link></CardHeading>
                <p>{service.description}</p>
                <div className="service-details">
                  <div className="service-meta">
                    <span className="service-duration"><Icon name="clock" /> {service.duration}</span>
                    <span className="service-price">${service.startingPrice}+</span>
                  </div>
                  <a className="button button--small button--plain service-book" href={shop.booking} target="_blank"
                    rel="noopener noreferrer" aria-label={`Book ${service.name}`}>
                    Book <Icon name="chevron" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
