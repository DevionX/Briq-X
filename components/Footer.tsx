import Link from "next/link";
import Image from "next/image";
import { IconMail } from "./Icons";
import styles from "./Footer.module.css";

const footerLinks = {
  Programme: [
    { label: "About",         href: "/about" },
    { label: "Programmes",    href: "/programs" },
    { label: "Focus Areas",   href: "/focus" },
    { label: "Portfolio",     href: "/portfolio" },
    { label: "Team",          href: "/team" },
    { label: "Roadmap",       href: "/roadmap" },
  ],
  Tracks: [
    { label: "Seed Track",           href: "/programs" },
    { label: "Build Track",          href: "/programs" },
    { label: "Scale Track",          href: "/programs" },
    { label: "Deep Tech Residency",  href: "/programs" },
    { label: "India Gateway",        href: "/programs" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use",   href: "#" },
    { label: "Cookie Policy",  href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Precision blueprint border lines */}
      <div className={styles.topBorder} aria-hidden="true"/>
      
      {/* Corner crosshairs (+) at joints */}
      <div className="crosshair cross-tl" style={{ opacity: 0.25 }} />
      <div className="crosshair cross-tr" style={{ opacity: 0.25 }} />
      
      <div className="container">
        <div className={styles.main}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logoRow} aria-label="BriqX home">
              <div className={styles.logoMark}>
                <Image src="/logo.png" alt="" width={26} height={26} className={styles.logoImg}/>
              </div>
              <span className={styles.logoText}>
                <span className={styles.logoBrand}>Briq</span>
                <span className={styles.logoAccent}>X</span>
              </span>
            </Link>
            <p className={styles.brandDesc}>
              India&apos;s first developer-native PropTech incubator.
              Powered by the Developer&apos;s live real estate portfolio.
            </p>
            <a href="mailto:hello@briqx.in" className={styles.contactLink}>
              <IconMail size={14}/> hello@briqx.in
            </a>
            <div className={styles.socialRow}>
              {[
                { label: "LinkedIn", text: "in",   href: "#" },
                { label: "X/Twitter",text: "𝕏",   href: "#" },
              ].map((s) => (
                <a key={s.label} href={s.href} className={styles.social} aria-label={s.label}>
                  {s.text}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className={styles.links}>
            {Object.entries(footerLinks).map(([section, items]) => (
              <div key={section} className={styles.linkGroup}>
                <h3 className={styles.linkHeading}>[ {section} ]</h3>
                <ul className={styles.linkList}>
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className={styles.link}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footerDivider} />

        <div className={styles.bottom}>
          <div className={styles.bottomLeft}>
            <p className={styles.copy}>© {new Date().getFullYear()} BriqX · the Developer Ltd. All rights reserved.</p>
            <p className={styles.madeIn}>India&apos;s First Developer-Native PropTech Incubator</p>
          </div>
          
          {/* Real-time system diagnostics monospaced telemetry data */}
          <div className={styles.diagnosticTelemetry}>
            <span className={styles.diagPulse} />
            <a
              href="https://www.devionx.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.telemetryLink}
            >
              Designed & Developed by DevionX Technologies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
