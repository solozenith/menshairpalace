import Image from "next/image";
import Link from "next/link";
import { legalLinks, shop, siteLinks } from "./site-data";
import { SocialLinks } from "./site-links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Image className="footer-logo" src="/images/logo.png" width={64} height={64} alt={shop.name} unoptimized />
            <p>Premium grooming experiences tailored exclusively for men. Combining the art of classic barbering with modern techniques.</p>
          </div>
          <nav aria-label="Quick links">
            <h2>Quick Links</h2>
            <div className="footer-list">
              {siteLinks.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
              <a href={shop.booking} target="_blank" rel="noopener noreferrer">Book Appointment</a>
            </div>
          </nav>
          <div>
            <h2>Contact</h2>
            <address className="footer-list">
              <span>{shop.street}</span>
              <span>{shop.city}</span>
              <a href={shop.phoneLink}>{shop.phone}</a>
            </address>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {shop.name}. All rights reserved.</p>
          <nav className="footer-legal" aria-label="Legal">
            {legalLinks.map(({ href, label }) => <Link className="text-link" href={href} key={href}>{label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
