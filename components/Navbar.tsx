"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { IconMenu, IconClose, IconArrow } from "./Icons";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Home",         href: "/" },
  { label: "About",        href: "/about" },
  { label: "Programs",     href: "/programs" },
  { label: "Focus Areas",  href: "/focus" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Team",         href: "/team" },
  { label: "Roadmap",      href: "/roadmap" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Lock body scroll when mobile open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Pixel crosshairs (+) for premium blueprint aesthetic */}
        <div className="crosshair cross-tl" style={{ opacity: scrolled ? 0.35 : 0.15 }} />
        <div className="crosshair cross-tr" style={{ opacity: scrolled ? 0.35 : 0.15 }} />
        <div className="crosshair cross-bl" style={{ opacity: scrolled ? 0.35 : 0.15 }} />
        <div className="crosshair cross-br" style={{ opacity: scrolled ? 0.35 : 0.15 }} />

        <div className={styles.inner}>

          {/* ── Logo ── */}
          <Link href="/" className={styles.logo} aria-label="BriqX home">
            <div className={styles.logoMark}>
              <Image src="/logo.png" alt="BriqX" width={30} height={30} priority className={styles.logoImg}/>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoBrand}>Briq</span>
              <span className={styles.logoAccent}>X</span>
            </div>
            <span className={styles.logoDivider} aria-hidden="true"/>
            <span className={styles.logoSub}>{"Baked by Developer "}</span>
          </Link>

          {/* Live system diagnostic status */}
          <div className={styles.liveSystemBadge}>
            <span className={styles.livePulse} />
            <span className={styles.liveText}>[SYS_OK // COHORT_01_OPEN]</span>
          </div>

          {/* ── Desktop links ── */}
          <ul className={styles.links} role="list">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.link} ${active ? styles.linkActive : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                    {active && <span className={styles.linkDot} aria-hidden="true"/>}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Actions ── */}
          <div className={styles.actions}>
            <Link href="/programs" className={`btn btn-primary ${styles.ctaBtn}`} id="nav-apply-cta">
              Apply Now <IconArrow size={14}/>
            </Link>
            <button
              className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <IconClose size={18}/> : <IconMenu size={18}/>}
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <div
          id="mobile-nav"
          className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ""}`}
          aria-hidden={!mobileOpen}
        >
          <ul className={styles.mobileLinks} role="list">
            {navLinks.map((link, i) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} style={{ animationDelay: `${i * 0.04}s` }} className={mobileOpen ? styles.mobileLinkIn : ""}>
                  <Link
                    href={link.href}
                    className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className={styles.mobileLinkNum}>0{i + 1}</span>
                    {link.label}
                    <span className={styles.mobileLinkArrow}><IconChevronRight size={14}/></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className={styles.mobileCta}>
            <Link href="/programs" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Apply for Cohort 1
            </Link>
          </div>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={`${styles.backdrop} ${mobileOpen ? styles.backdropOpen : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}

// Small helper used inside mobile menu
function IconChevronRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
