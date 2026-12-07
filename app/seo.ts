import type { Metadata } from "next";
import { shop, shopHours, shopPhoneNumbers } from "./site-data";

export const siteUrl = new URL(process.env.SITE_URL || "https://menshairpalace.com");

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export const businessId = absoluteUrl("/#business");

const storefront = {
  src: "/images/storefront.webp",
  alt: "Men's Hair Palace storefront in Camp Hill, Pennsylvania",
  width: 2560,
  height: 1920,
};

type SeoPage = {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  published?: string;
  modified?: string;
};

export function pageMetadata({ title, description, path, image = storefront, published, modified }: SeoPage): Metadata {
  const pageTitle = `${title} | ${shop.name}`;
  const canonical = absoluteUrl(path);
  const socialImage = { url: absoluteUrl(image.src), alt: image.alt, width: image.width, height: image.height };

  return {
    title: pageTitle,
    description,
    alternates: { canonical },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: shop.name,
      locale: "en_US",
      images: [socialImage],
      ...(published ? { type: "article", publishedTime: published, modifiedTime: modified } : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: absoluteUrl("/"),
      name: shop.name,
      publisher: { "@id": businessId },
      inLanguage: "en-US",
    },
    {
      "@type": "HairSalon",
      "@id": businessId,
      name: shop.name,
      url: absoluteUrl("/"),
      telephone: shop.phones.frontDesk.href.slice(4),
      contactPoint: shopPhoneNumbers.map(({ purpose, href }) => ({
        "@type": "ContactPoint",
        contactType: purpose,
        telephone: href.slice(4),
      })),
      logo: absoluteUrl("/images/logo.png"),
      image: [absoluteUrl(storefront.src), absoluteUrl("/images/waiting-area.webp")],
      address: {
        "@type": "PostalAddress",
        streetAddress: shop.street,
        addressLocality: shop.locality,
        addressRegion: shop.region,
        postalCode: shop.postalCode,
        addressCountry: "US",
      },
      openingHoursSpecification: shopHours.flatMap(([day, hours]) => hours ? [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${day}`,
        opens: hours.opens,
        closes: hours.closes,
      }] : []),
      hasMap: shop.directions,
      sameAs: [shop.facebook, shop.instagram],
    },
  ],
};
