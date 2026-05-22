import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import AnimCounter from "@/components/AnimCounter";
import MouseGlowCard from "@/components/MouseGlowCard";
import { IconCheck, IconArrow } from "@/components/Icons";
import ApplyForm from "./ApplyForm";
import ProgramsClient from "./ProgramsClient";
import styles from "./programs.module.css";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Seed, Build, Scale and Deep Tech tracks - BriqX programme structure and application.",
};

const gatewayPoints = [
  "Guaranteed first Indian reference client - the Developer - from day one",
  "Legal and compliance support for Indian market entry",
  "Channel partnership development across the Developer's network",
  "Generates immediate programme revenue (before equity upside)",
  "Brings global best practices to the Indian PropTech ecosystem",
];

export default function ProgramsPage() {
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
              <span className="code-tag">PROGRAMMES // FOUR_SPEEDS_OF_INNOVATION</span>
            </Reveal>
            <Reveal delay={0.08}>
              <div className={styles.heroLayout}>
                <h1 className={`${styles.heroTitle} display-lg`}>
                  Built for Every Stage of Your <span className="text-gradient-accent">PropTech Journey.</span>
                </h1>
                <div className={styles.heroStats}>
                  <div className={styles.heroStat}>
                    <div className={styles.heroStatVal}><AnimCounter end={8} />-<AnimCounter end={10} /></div>
                    <div className={styles.heroStatLabel}>Startups per cohort</div>
                  </div>
                  <div className={styles.heroStat}>
                    <div className={styles.heroStatVal}><AnimCounter end={6} suffix=" mo" /></div>
                    <div className={styles.heroStatLabel}>Cohort cycle</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={styles.heroSub}>
                We don&apos;t believe in one-size-fits-all accelerators. BriqX runs targeted
                tracks matched exactly to where your company is - from pre-revenue ideas to 
                Series A scale-ups, equipped with dedicated pilot infrastructure.
              </p>
            </Reveal>
          </div>

          <div className="tech-guide-h" style={{ bottom: "0" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════
          INTERACTIVE COHORT TABS
      ═══════════════════════════════════ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <ProgramsClient />
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════
          GATEWAY PROGRAMME
      ═══════════════════════════════════ */}
      <section className={`section section-alt`}>
        <div className="container">
          <div className={styles.gateway}>
            <Reveal className={styles.gatewayLeft}>
              <span className="section-eyebrow">India Gateway Programme</span>
              <h2 className="section-title">Global PropTech Enters India Through Us</h2>
              <p className={styles.gatewayDesc}>
                A paid 90-day market entry track for international proptech companies
                from Southeast Asia, the Middle East, Europe, and the US. Validate
                your product in India with the Developer as your first Indian reference client.
              </p>
              <Link href="#apply" className="btn btn-primary" id="gateway-apply" style={{ marginTop: "var(--s-4)", width: "fit-content" }}>
                Express Interest <IconArrow size={14}/>
              </Link>
            </Reveal>
            <Reveal delay={0.1} className={styles.gatewayRight}>
              <div className={`card card-accent ${styles.gatewayCard}`} style={{ background: "#FFFFFF" }}>
                <div className="crosshair cross-tl" />
                <div className="crosshair cross-tr" />
                <div className="crosshair cross-bl" />
                <div className="crosshair cross-br" />

                <div style={{ marginBottom: "var(--s-3)", borderBottom: "1px solid var(--border)", paddingBottom: "var(--s-2)" }}>
                  <span className="code-tag">GLOBAL_ACCESS // REGULATORY_GATEWAY</span>
                </div>

                <h3 className={styles.gatewayTitle}>Gateway Benefits</h3>
                <ul className="check-list">
                  {gatewayPoints.map((p) => (
                    <li key={p} className="check-item">
                      <span className="check-icon" style={{ color: "var(--accent)" }}><IconCheck size={14}/></span>
                      <span style={{ fontSize: "0.9rem", color: "var(--tx-2)", fontWeight: "500" }}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          APPLY FORM
      ═══════════════════════════════════ */}
      <section className="section" id="apply">
        <div className="container">
          <Reveal>
            <div className={styles.applyBox}>
              <div className={styles.applyLeft}>
                <span className="code-tag">REGISTRATION // COHORT_01</span>
                <h2 className={styles.applyTitle} style={{ marginTop: "var(--s-3)" }}>Apply to BriqX</h2>
                <p className={styles.applySub}>Applications reviewed on a rolling basis. Response within 2 weeks.</p>
                
                <div className={styles.applyDetails}>
                  <div className={styles.applyDetail}>
                    <span className={styles.applyDetailLabel}>Next Cohort Starts</span>
                    <span className={styles.applyDetailVal}>Q3 2026</span>
                  </div>
                  <div className={styles.applyDetail}>
                    <span className={styles.applyDetailLabel}>Location</span>
                    <span className={styles.applyDetailVal}>Mumbai (the Developer Innovation Center)</span>
                  </div>
                </div>
              </div>
              <div className={styles.applyRight}>
                <ApplyForm/>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
