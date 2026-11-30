import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../../blog/posts";
import { Breadcrumbs } from "../../breadcrumbs";
import { JsonLd } from "../../json-ld";
import { absoluteUrl, businessId, pageMetadata } from "../../seo";
import { ShopMap } from "../../shop-map";
import { getService, locationLink, services, shop } from "../../site-data";
import { AppointmentLink } from "../../site-links";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();

  return pageMetadata({
    title: `${service.seoTitle} in ${shop.locality}, ${shop.region}`,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: { src: service.image, alt: service.imageAlt, width: 1024, height: 768 },
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const url = absoluteUrl(path);
  const guides = posts.filter((post) => post.relatedServices.includes(service.slug));

  return (
    <div className="interior">
      <div className="container">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: service.name, href: path }]} />
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: service.title,
          serviceType: service.name,
          description: service.seoDescription,
          url,
          image: absoluteUrl(service.image),
          provider: { "@type": "HairSalon", "@id": businessId, name: shop.name, url: absoluteUrl("/") },
          offers: {
            "@type": "Offer",
            url: shop.booking,
            priceSpecification: { "@type": "PriceSpecification", minPrice: service.startingPrice, priceCurrency: "USD" },
          },
        }} />
        <div className="detail-lead">
          <header>
            <p className="eyebrow">{shop.locality}, {shop.region}</p>
            <h1 className="page-title">{service.title}</h1>
            <p className="page-deck">{service.intro}</p>
            <dl className="detail-facts">
              <div><dt>Approx. time</dt><dd>{service.duration}</dd></div>
              <div><dt>Starting price</dt><dd>${service.startingPrice}</dd></div>
            </dl>
            <AppointmentLink label="Book this service" />
          </header>
          <div className="card detail-image">
            <Image src={service.image} alt={service.imageAlt} fill preload
              sizes="(min-width: 1328px) 560px, (min-width: 900px) 44vw, calc(100vw - 48px)" />
          </div>
        </div>
        <div className="detail-body">
          <div className="prose">
            <h2>What to expect</h2>
            <ul>{service.expectations.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2>Before you book</h2>
            <p>{service.preparation}</p>
          </div>
          <aside className="card detail-aside" aria-labelledby="detail-visit-heading">
            <h2 id="detail-visit-heading">Visit the Shop</h2>
            <address>{shop.street}<br />{shop.city}</address>
            <a className="text-link" href={shop.phoneLink}>{shop.phone}</a>
            <Link className="text-link" href={locationLink.href}>Map, directions, and hours</Link>
            <ShopMap />
          </aside>
        </div>
        {guides.length > 0 && (
          <section className="related-links" aria-labelledby="service-guides-heading">
            <h2 id="service-guides-heading">Helpful grooming guides</h2>
            <ul>{guides.map((post) => <li key={post.slug}><Link href={`/blog/${post.slug}`}>{post.title}</Link></li>)}</ul>
          </section>
        )}
        <section className="related-links" aria-labelledby="related-services-heading">
          <h2 id="related-services-heading">More barbershop services</h2>
          <ul>{services.filter((item) => item.slug !== service.slug).map((item) => (
            <li key={item.slug}><Link href={`/services/${item.slug}`}>{item.name}</Link></li>
          ))}</ul>
        </section>
      </div>
    </div>
  );
}
