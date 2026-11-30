import Link from "next/link";
import { JsonLd } from "./json-ld";
import { absoluteUrl } from "./seo";

export function Breadcrumbs({ items }: { items: readonly { label: string; href: string }[] }) {
  const trail = [{ label: "Home", href: "/" }, ...items];

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {trail.map(({ label, href }, index) => (
            <li key={href}>
              {index > 0 && <span className="breadcrumb-divider" aria-hidden="true">/</span>}
              {index === trail.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ label, href }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: label,
          item: absoluteUrl(href),
        })),
      }} />
    </>
  );
}
