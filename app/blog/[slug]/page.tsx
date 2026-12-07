import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "../../breadcrumbs";
import { JsonLd } from "../../json-ld";
import { absoluteUrl, businessId, pageMetadata } from "../../seo";
import { services, shop } from "../../site-data";
import { AppointmentLink } from "../../site-links";
import { bookingMenu, guideTopics } from "../guide";
import { formatPostDate, postImagePaths, posts, type GuideImage } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

function getPost(slug: string) {
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);

  return pageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: { width: 1024, height: 768, ...post.image },
    published: post.published,
    modified: post.updated,
  });
}

function ArticleFigure({ image, caption, cover = false }: { image: GuideImage; caption?: string; cover?: boolean }) {
  const portrait = !cover && image.width && image.height && image.height > image.width;
  return (
    <figure className={portrait ? "article-figure article-figure--portrait" : "article-figure"}>
      <div className={cover ? "card article-image" : "card article-inset"}>
        <Image src={image.src} alt={image.alt} {...(cover
          ? { fill: true, preload: true, sizes: "(min-width: 928px) 880px, calc(100vw - 48px)" }
          : { width: image.width, height: image.height, sizes: portrait ? "(min-width: 528px) 480px, calc(100vw - 48px)" : "(min-width: 848px) 800px, calc(100vw - 48px)" })} />
      </div>
      {(caption || image.credit) && (
        <figcaption>
          {caption}{caption && image.credit && " "}
          {image.credit && <>Photo: <a className="text-link" href={image.credit.href}>{image.credit.label}</a>.</>}
        </figcaption>
      )}
    </figure>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  const path = `/blog/${post.slug}`;
  const url = absoluteUrl(path);
  const related = services.filter((service) => post.relatedServices.includes(service.slug));
  const topic = guideTopics[post.topic];
  const author = { "@type": "Organization", "@id": businessId, name: shop.name, url: absoluteUrl("/") };

  return (
    <div className="interior">
      <div className="article-container">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title, href: path }]} />
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          url,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          headline: post.title,
          description: post.description,
          image: postImagePaths(post).map(absoluteUrl),
          author,
          publisher: { ...author, logo: absoluteUrl("/images/logo.png") },
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
          inLanguage: "en-US",
        }} />
        <article>
          <header className="article-header">
            <p className="eyebrow">{topic.label}</p>
            <h1 className="page-title">{post.title}</h1>
            <p className="post-byline">By {shop.name} <span aria-hidden="true">/</span> <time dateTime={post.published}>{formatPostDate(post.published)}</time>
              {post.updated && <> (updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>)</>}
            </p>
          </header>
          <ArticleFigure image={post.image} cover />
          <div className="prose article-prose">
            <p className="article-lead">{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.image && <ArticleFigure image={section.image} caption={section.image.caption} />}
                {section.link && <Link className="text-link article-section-link" href={section.link.href}>{section.link.label}</Link>}
              </section>
            ))}
          </div>
        </article>
        <aside className="card article-related" aria-labelledby="article-services-heading">
          <h2 id="article-services-heading">Related services in Camp Hill, PA</h2>
          <ul>
            {related.map((service) => (
              <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.name}</Link></li>
            ))}
            <li><a href={bookingMenu}>See the full booking menu</a></li>
          </ul>
        </aside>
        <Link className="text-link article-back" href={`/blog#${post.topic}`}>More guides: {topic.label}</Link>
        <div className="blog-booking">
          <AppointmentLink label="Book Now" />
        </div>
      </div>
    </div>
  );
}
