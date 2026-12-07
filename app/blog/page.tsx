import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { pageMetadata } from "../seo";
import { shop } from "../site-data";
import { AppointmentLink } from "../site-links";
import { bookingMenu, guideTopics } from "./guide";
import { posts } from "./posts";

export const metadata = pageMetadata({
  title: "Men's Grooming Blog: Barbershop Guides",
  description: "Practical barbershop guides from Men's Hair Palace in Camp Hill, PA. Explore men's cuts, beard trims, shaves, color, waxing, facials, and pedicures.",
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
          <p className="page-deck">Not sure which guard to ask for, how much mustache to keep, or what to book? Browse practical guides from our Camp Hill barbershop.</p>
        </header>
        <nav className="related-links" aria-label="Browse grooming topics">
          <ul>{Object.entries(guideTopics).map(([topic, { label }]) => (
            <li key={topic}><a href={`#${topic}`}>{label}</a></li>
          ))}</ul>
        </nav>
        {Object.entries(guideTopics).map(([topic, { label }]) => (
          <section className="blog-topic" id={topic} key={topic} aria-labelledby={`${topic}-heading`}>
            <h2 id={`${topic}-heading`}>{label}</h2>
            <div className="blog-grid">
              {posts.filter((post) => post.topic === topic).map((post) => (
                <article className="card post-card" key={post.slug}>
                  <div className="post-card-image">
                    <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1024px) 120px, 80px" />
                  </div>
                  <h3><Link href={`/blog/${post.slug}`} className="card-link" prefetch={false}>{post.title}</Link></h3>
                  <p>{post.description}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
        <a className="text-link article-back" href={bookingMenu}>See the full Camp Hill booking menu</a>
        <div className="blog-booking">
          <AppointmentLink label="Book Now" />
        </div>
      </div>
    </div>
  );
}
