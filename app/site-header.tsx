"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { headerLinks, shop } from "./site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`site-header${!isHome || scrolled || menuOpen ? " site-header--solid" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav className="header-nav" aria-label="Main navigation">
        <div className="header-row">
          <Link href={isHome ? "/#hero" : "/"} className="brand" onClick={() => setMenuOpen(false)}>
            <Image src="/images/logo.png" width={48} height={48} alt={`${shop.name} home`} unoptimized />
          </Link>
          <div className="nav-links">
            {headerLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="nav-link" aria-current={pathname === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </div>
          <a className="button button--dark nav-book" href={shop.booking} target="_blank" rel="noopener noreferrer">
            Book Now
          </a>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
        <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
          {headerLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="mobile-nav-link" aria-current={pathname === href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <a className="button button--dark" href={shop.booking} target="_blank" rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}>
            Book Now
          </a>
        </div>
      </nav>
    </header>
  );
}
