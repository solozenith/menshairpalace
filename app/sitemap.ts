import type { MetadataRoute } from "next";
import { postImagePaths, posts } from "./blog/posts";
import { absoluteUrl } from "./seo";
import { contactLink, legalLinks, locationLink, services } from "./site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/services", "/blog"].map((path) => ({ url: absoluteUrl(path) })),
    ...[locationLink, contactLink, ...legalLinks].map(({ href }) => ({ url: absoluteUrl(href) })),
    ...services.map(({ slug }) => ({ url: absoluteUrl(`/services/${slug}`) })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated ?? post.published,
      images: postImagePaths(post).map(absoluteUrl),
    })),
  ];
}
