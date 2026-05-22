import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconGlobe, IconArrow } from "@/components/Icons";
import TeamClient from "./TeamClient";
import styles from "./team.module.css";

export const metadata: Metadata = {
  title: "Team // BriqX",
  description: "The leadership and advisory team behind BriqX by the Developer.",
};

export default function TeamPage() {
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
              <span className="code-tag">ORGANISATION // ACTIVE_ROSTER</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className={`${styles.heroTitle} display-lg`}>
                Built by Real Estate<br />for <span className="text-gradient-accent">Real Estate.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={styles.heroSubText}>
                We are practitioners, builders, and developers who understand physical asset constraints. 
                BriqX isn&apos;t run by standard program managers; it is run by venture leaders and developers who direct active construction capital.
              </p>
            </Reveal>
          </div>
          
          <div className="tech-guide-h" style={{ bottom: "0" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════
          INTERACTIVE ROSTER SCREEN
      ═══════════════════════════════════ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <TeamClient />
        </div>
      </section>

      {/* ═══════════════════════════════════
          JOIN CTA
      ═══════════════════════════════════ */}
      <section className={`section section-alt`}>
        <div className="container">
          <Reveal>
            <div className={styles.joinBox}>
              <div className="crosshair cross-tl" />
              <div className="crosshair cross-tr" />
              <div className="crosshair cross-bl" />
              <div className="crosshair cross-br" />
              
              <div className="icon-wrap" style={{ color: "var(--icon-color)", width: 52, height: 52 }}>
                <IconGlobe size={24} />
              </div>
              <h2 className={styles.joinTitle}>Interested in Joining as an Advisor or Scout?</h2>
              <p className={styles.joinDesc}>
                We&apos;re building our global scout network and seeking experienced
                advisors across construction, climate, AI, and venture capital.
              </p>
              <Link href="/programs" className="btn btn-primary" id="team-join-cta">
                Get in Touch <IconArrow size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
