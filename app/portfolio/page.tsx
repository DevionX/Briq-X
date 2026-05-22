import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import AnimCounter from "@/components/AnimCounter";
import { IconCheck, IconArrow } from "@/components/Icons";
import PortfolioClient from "./PortfolioClient";
import styles from "./portfolio.module.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "BriqX sourcing strategy, competitive landscape, and target portfolio metrics.",
};

const advantages = [
  "the Developer as first reference client - no other incubator in India offers this",
  "Live pilot site commitment before programme start",
  "Real deployment proofs, not sandbox pilots or PoCs",
  "Positioned as India's #1 innovation-forward developer in premium segment",
  "First right of refusal on portfolio technology across all the Developer sites",
];

export default function PortfolioPage() {
  return (
    <>
      {/* ═══════════════════════════════════
          HERO
      ═══════════════════════════════════ */}
      <section className={styles.hero}>
        <div className="tech-grid" aria-hidden="true" />
        <div className="container">
          <div className="tech-guide-h" style={{ top: "0" }} />
          
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-3)", zIndex: 1, position: "relative" }}>
            <Reveal>
              <span className="code-tag">PORTFOLIO // COHORT_01_TARGETS</span>
            </Reveal>
            <Reveal delay={0.08}>
              <div className={styles.heroStats}>
                <div className={styles.heroStatMain}>
                  <div className={styles.heroArrow}></div>
                  <div>
                    <div className={styles.heroStatPair}>
                      <span className={styles.heroStatFrom}>$40.9Bn</span>
                      <span className={styles.heroArrowText}>→</span>
                      <AnimCounter end={104.57} prefix="$" suffix="Bn" decimals={2} className={styles.heroStatTo}/>
                    </div>
                    <p className={styles.heroStatLabel}>Global PropTech Market Size (2025 → 2034)</p>
                  </div>
                </div>
                <div className={styles.heroMini}>
                  <div className={styles.heroMiniItem}>
                    <AnimCounter end={30} suffix="-40" className={styles.heroMiniVal}/>
                    <span className={styles.heroMiniLabel}>Cohort targets (Y1-Y3)</span>
                  </div>
                  <div className={styles.heroMiniItem}>
                    <AnimCounter end={25} suffix="-30%" className={styles.heroMiniVal} style={{ color: "#0047FF" }} />
                    <span className={styles.heroMiniLabel}>Target IRR (5-yr)</span>
                  </div>
                  <div className={styles.heroMiniItem}>
                    <AnimCounter end={2} suffix="-8%" className={styles.heroMiniVal}/>
                    <span className={styles.heroMiniLabel}>Equity per startup</span>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <h1 className={`${styles.heroTitle} display-lg`}>
                Six Sourcing Channels.<br/>One High-Precision <span className="text-gradient-accent">Deal Flow Radar.</span>
              </h1>
            </Reveal>
          </div>

          <div className="tech-guide-h" style={{ bottom: "0" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════
          INTERACTIVE RADAR SCREEN
      ═══════════════════════════════════ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <PortfolioClient />
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════
          STRUCTURAL ADVANTAGES
      ═══════════════════════════════════ */}
      <section className={`section section-alt`}>
        <div className="container">
          <Reveal>
            <div className={styles.advantageBox}>
              <div className={styles.advantageBoxLeft}>
                <span className="code-tag">BENCHMARKS // COMPARATIVE_ADVANTAGE</span>
                <h3 className={styles.advantageTitle} style={{ marginTop: "var(--s-3)" }}>
                  A Signed LOI Is Part of the Offer. No Other Incubator in India Can Match This.
                </h3>
                <p className={styles.advantageSub}>
                  Most proptech accelerators act as brokers, connecting you to developers in exchange for equity. 
                  BriqX is built by the developer itself. We don&apos;t make introductions; we make deployments.
                </p>
              </div>
              
              <ul className={styles.advantageList}>
                {advantages.map((a, idx) => (
                  <li key={idx} className={styles.advantageItem}>
                    <span className={styles.advantageCheckIcon}><IconCheck size={14}/></span>
                    <span className={styles.advantageItemText}>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════
          CTA ROW
      ═══════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={styles.ctaRow}>
              <div>
                <span className="code-tag">NEXT_STEPS // COHORT_01_OPEN</span>
                <h2 className={styles.ctaTitle} style={{ marginTop: "var(--s-3)" }}>Ready to Secure Your Pilot?</h2>
              </div>
              <div className={styles.ctaActions}>
                <Link href="/programs" className="btn btn-primary" id="portfolio-cta">Apply for Cohort 1 <IconArrow size={14}/></Link>
                <Link href="/team" className="btn btn-secondary">Meet the Advisors</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
