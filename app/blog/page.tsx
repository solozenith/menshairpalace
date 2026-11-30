import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { shop } from "../site-data";
import { formatPostDate, posts } from "./posts";

export const metadata = pageMetadata({
  title: "Grooming Blog: Haircuts, Fades & Beards",
  description: "Read men's grooming guides from Men's Hair Palace in Camp Hill, PA. Learn how to pick a fade, describe a beard trim, and prepare for a hot towel shave.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="interior">
      <div className="container">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />
        <header className="page-intro">
          <p className="eyebrow">{shop.name}</p>
          <h1 className="page-title">The Grooming Blog</h1>
          <p className="page-deck">Find the right words for your next haircut or beard trim, learn what to expect in the chair, and make your cut last between visits.</p>
        </header>
        <div className="blog-grid">
          {posts.map((post) => (
            <article className="card post-card" key={post.slug}>
              <div className="post-card-image">
                <Image src={post.image.src} alt="" fill
                  sizes="(min-width: 1328px) 624px, (min-width: 768px) calc((100vw - 80px) / 2), calc(100vw - 48px)" />
              </div>
              <div className="post-card-body">
                <time className="post-date" dateTime={post.published}>{formatPostDate(post.published)}</time>
                <h2><Link href={`/blog/${post.slug}`} className="card-link" prefetch={false}>{post.title}</Link></h2>
                <p>{post.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
