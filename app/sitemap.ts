import type { MetadataRoute } from "next";
import { postImagePaths, posts } from "./blog/posts";
import { absoluteUrl } from "./seo";
import { legalLinks, services, siteLinks } from "./site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    ...[...siteLinks, ...legalLinks].map(({ href }) => ({ url: absoluteUrl(href) })),
    ...services.map(({ slug }) => ({ url: absoluteUrl(`/services/${slug}`) })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated ?? post.published,
      images: postImagePaths(post).map(absoluteUrl),
    })),
  ];
}
