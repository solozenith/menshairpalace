import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { absoluteUrl } from "./seo";
import { contactLink, legalLinks, locationLink, services } from "./site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/services", "/blog"].map((path) => ({ url: absoluteUrl(path) })),
    ...[locationLink, contactLink, ...legalLinks].map(({ href }) => ({ url: absoluteUrl(href) })),
    ...services.map(({ slug }) => ({ url: absoluteUrl(`/services/${slug}`) })),
    ...posts.map(({ slug, published }) => ({ url: absoluteUrl(`/blog/${slug}`), lastModified: published })),
  ];
}
