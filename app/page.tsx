"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import AnimCounter from "@/components/AnimCounter";
import Marquee from "@/components/Marquee";
import {
  IconArrow, IconCheck,
} from "@/components/Icons";
import {
  FloorplanLab, LoiContract, ClimateGauge, YieldChart, NetworkGlobe, TimelineTrack
} from "@/components/BlueprintGraphics";
import InteractiveCalculator from "@/components/InteractiveCalculator";
import styles from "./home.module.css";

const marqueeItems = [
  "Agentic AI", "Smart Buildings", "PropTech Fintech", "3D Construction",
  "Climate Tech", "IoT & Sensors", "Robotics", "Community OS",
  "Deep Tech", "ESG Compliance", "Fractional Ownership", "RegTech",
];

const marketStats = [
  { end: 40.9,   suffix: "Bn",  prefix: "$",  label: "Global PropTech 2025",   sub: "→ $104.57Bn by 2034", decimals: 1 },
  { end: 9.6,    suffix: "%",   prefix: "",   label: "PropTech CAGR India",     sub: "₹100Bn target by 2030", decimals: 1 },
  { end: 16.7,   suffix: "Bn",  prefix: "$",  label: "VC Investment 2025",      sub: "↑67.9% year-on-year", decimals: 1 },
  { end: 42,     suffix: "%",   prefix: "",   label: "AI PropTech Growth Rate", sub: "2× the sector average", decimals: 0 },
];

const pillars = [
  {
    num: "01",
    title: "Live Real Estate Laboratory",
    desc: "the Developer's active portfolio of residential and commercial sites serves as your testbed. Real buildings. Real tenants. Real data - not synthetic sandboxes.",
    stat: "5M+ sq ft", statLabel: "Active portfolio access",
    Graphic: FloorplanLab
  },
  {
    num: "02",
    title: "Day-One LOI from the Developer",
    desc: "You receive a signed letter of intent to pilot before you even join the programme. Your commercial start line moves forward by 12-18 months on day one.",
    stat: "Day 1", statLabel: "Customer commitment",
    Graphic: LoiContract
  },
  {
    num: "03",
    title: "Climate Mandate Built In",
    desc: "Net-positive outcomes aren't optional. Every company in our portfolio must be climate-positive - aligned with the ESG mandates institutional investors now require.",
    stat: "100%", statLabel: "Portfolio net-positive",
    Graphic: ClimateGauge
  },
  {
    num: "04",
    title: "25-30% Target IRR",
    desc: "Equity stakes of 2-8% per company. A dedicated investment vehicle launching in Year 2. Returns built on the Developer's credibility and deep enterprise deployment.",
    stat: "2-8%", statLabel: "Equity per company",
    Graphic: YieldChart
  },
  {
    num: "05",
    title: "Global Scout Network",
    desc: "10-15 regional scouts in New York, London, Singapore, Dubai, Tel Aviv, Berlin, and Nairobi. We recruit from where the best PropTech ideas are being built.",
    stat: "10-15", statLabel: "Global scouts",
    Graphic: NetworkGlobe
  },
  {
    num: "06",
    title: "Rolling 6-Month Cohorts",
    desc: "8-10 startups per cohort, two cohorts per year, across Seed, Build, Scale, and Deep Tech tracks. Apply at any stage - we have a track for where you are.",
    stat: "2×", statLabel: "Cohorts per year",
    Graphic: TimelineTrack
  },
];

const outcomes = [
  "Signed pilot LOI before programme start",
  "Co-working space inside a the Developer flagship property",
  "Seed funding or investment access (equity or convertible note)",
  "Mentorship from construction, planning, and sales leadership",
  "Investor network access and Demo Day with 20+ institutional attendees",
  "Legal, accounting, and HR on a shared-services basis",
  "First right of refusal for the Developer portfolio-wide deployment",
];

// Helper card to manage hover state and connect SVG graphics dynamically
function BentoPillarCard({ pillar, index }: { pillar: typeof pillars[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Graphic = pillar.Graphic;

  // Bento sizing: first and fourth cards span 2 columns
  const isBentoWide = index === 0 || index === 3;
  const bentoClass = isBentoWide ? styles.bentoWide : styles.bentoNormal;

  return (
    <Reveal delay={index * 0.08} className={bentoClass}>
      <div 
        className={`${styles.pillarCard} card card-accent`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Fine engineering crosshairs at card joints */}
        <div className="crosshair cross-tl" />
        <div className="crosshair cross-tr" />
        <div className="crosshair cross-bl" />
        <div className="crosshair cross-br" />

        {/* Diagnostic tag */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--s-3)" }}>
          <span className="code-tag">INCUBATOR // CARD_{pillar.num}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--tx-4)" }}>[SEC_STABLE]</span>
        </div>

        {/* Live SVG Visualizer */}
        <div style={{ marginBottom: "var(--s-4)" }}>
          <Graphic isHovered={isHovered} />
        </div>

        <h3 className={styles.pillarTitle}>{pillar.title}</h3>
        <p className={styles.pillarDesc}>{pillar.desc}</p>
        
        <div className={styles.pillarStat}>
          <span className={styles.pillarStatVal}>{pillar.stat}</span>
          <span className={styles.pillarStatLabel}>{pillar.statLabel}</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          THEATRICAL HERO SECTION
      ═══════════════════════════════════════════ */}
      <section className={styles.hero}>
        <div className="tech-grid" aria-hidden="true" />
        
        {/* Full-width technical guidelines framing the screen */}
        <div className="tech-guide-h" style={{ top: "0" }} />
        <div className="tech-guide-h" style={{ bottom: "0" }} />

        <div className={`container ${styles.heroContainer}`} style={{ zIndex: 1 }}>
          
          <div className={styles.heroGrid}>
            
            {/* Left Column: Heading and CTAs */}
            <div className="anim-reveal-up" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ marginBottom: "var(--s-4)" }}>
                <span className="badge badge-accent">
                  COHORT 1 OPEN · APPLICATIONS 2026
                </span>
              </div>

              <h1 className={`${styles.heroTitle} display-xl`}>
                Where India&apos;s<br/>
                <span className="text-gradient-accent">PropTech Future</span><br/>
                Gets Built
              </h1>

              <p className={styles.heroSub}>
                BriqX is India&apos;s first developer-native incubator.
                Backed by the Developer&apos;s live real estate portfolio, we give founders
                a real customer, a real site, and a real revenue path - from day one.
                No sandbox pilots. Just actual commercial deployment.
              </p>

              <div className={styles.heroCtas}>
                <Link href="/programs" className="btn btn-primary" id="hero-cta-primary">
                  Apply for Cohort 1 <IconArrow size={15}/>
                </Link>
                <Link href="/about" className="btn btn-secondary" id="hero-cta-secondary">
                  Gap Analysis
                </Link>
              </div>
            </div>

            {/* Right Column: Live Interactive Calculator */}
            <div className="anim-reveal-up" style={{ display: "flex", justifyContent: "center", alignItems: "center", animationDelay: "0.15s" }}>
              <InteractiveCalculator />
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MARQUEE
      ═══════════════════════════════════════════ */}
      <div className={styles.marqueeStrip}>
        <Marquee items={marqueeItems} speed={30}/>
      </div>

      {/* ═══════════════════════════════════════════
          MARKET STATS
      ═══════════════════════════════════════════ */}
      <section className={`section-sm ${styles.statsSection}`}>
        <div className="container">
          <Reveal>
            <div className={styles.statsHeader}>
              <span className="section-eyebrow">Market Opportunity</span>
              <h2 className="section-title">India PropTech Is at an Inflection Point</h2>
            </div>
          </Reveal>
          
          <div className={styles.statsGrid}>
            {marketStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="card card-accent" style={{ borderTop: "3px solid var(--accent)", borderRadius: "var(--r-sm)" }}>
                  <div className="crosshair cross-tl" />
                  <div className="crosshair cross-tr" />
                  
                  <div style={{ marginBottom: "var(--s-2)" }}>
                    <span className="code-tag">STAT // INDEX_0{i + 1}</span>
                  </div>

                  <div className="stat-value" style={{ color: "var(--tx-1)" }}>
                    <AnimCounter end={s.end} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals}/>
                  </div>
                  <div className={styles.statCardLabel}>{s.label}</div>
                  <div className={styles.statCardSub}>{s.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6 PILLARS BENTO GRID
      ═══════════════════════════════════════════ */}
      <section className={`section section-alt ${styles.pillarsSection}`}>
        <div className="container">
          <Reveal>
            <div className={styles.pillarsHeader}>
              <span className="section-eyebrow">Why BriqX</span>
              <h2 className="section-title">Structurally Impossible to Replicate Without Being an Active Developer</h2>
              <p className="section-subtitle">
                Most incubators give you a desk and a mentor. We give you something
                no one else can - a real customer and an active construction testbed before you even arrive.
              </p>
            </div>
          </Reveal>

          <div className={styles.pillarsBento}>
            {pillars.map((pillar, i) => (
              <BentoPillarCard key={pillar.num} pillar={pillar} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          WHAT FOUNDERS GET
      ═══════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div className={styles.outcomesLayout}>
            <Reveal className={styles.outcomesLeft}>
              <span className="section-eyebrow">What Founders Receive</span>
              <h2 className="section-title">More Than a Programme.<br/>A Commercial Head-Start.</h2>
              <p className={styles.outcomesDesc}>
                Every startup admitted to BriqX receives a bundle of tangible resources,
                access, and commitments - not promises or introductions, but binding agreements
                and operational infrastructure.
              </p>
              <Link href="/programs" className="btn btn-primary" id="home-outcomes-cta" style={{ width: "fit-content" }}>
                See Full Programme Details <IconArrow size={14}/>
              </Link>
            </Reveal>

            <div className={styles.outcomesRight}>
              <div className="card card-accent" style={{ padding: "var(--s-6) var(--s-7)" }}>
                <div className="crosshair cross-tl" />
                <div className="crosshair cross-tr" />
                <div className="crosshair cross-bl" />
                <div className="crosshair cross-br" />

                <div style={{ marginBottom: "var(--s-4)", borderBottom: "1px solid var(--border)", paddingBottom: "var(--s-3)" }}>
                  <span className="code-tag">DOSSIER // DEPLOYMENT_BENEFITS</span>
                </div>

                <ul className="check-list">
                  {outcomes.map((o, i) => (
                    <Reveal key={o} delay={i * 0.06} as="li" className="check-item">
                      <span className="check-icon">
                        <IconCheck size={15}/>
                      </span>
                      <span style={{ fontSize: "0.95rem", color: "var(--tx-2)", fontWeight: "500" }}>{o}</span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════════════ */}
      <section className={`section-sm ${styles.bottomCta}`}>
        <div className="container">
          <Reveal>
            <div className={styles.bottomCtaInner}>
              <div className={styles.bottomCtaLeft}>
                <span className={styles.bottomCtaNum}>8-10</span>
                <div>
                  <h2 className={styles.bottomCtaTitle}>Spots Available in Cohort 1.</h2>
                  <p className={styles.bottomCtaSub}>Rolling applications. Response within 2 weeks. First cohort launches 2026.</p>
                </div>
              </div>
              <div className={styles.bottomCtaActions}>
                <Link href="/programs" className="btn btn-primary" id="home-bottom-cta">
                  Apply Now <IconArrow size={14}/>
                </Link>
                <Link href="/focus" className="btn btn-ghost" id="home-focus-link">
                  Explore Focus Areas
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
