"use client";

import React from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconBuilding, IconRocket, IconLeaf, IconNetwork, IconCheck, IconArrow } from "@/components/Icons";
import styles from "./about.module.css";

const gapItems = [
  { num: "01", issue: "No developer-backed testbed",    detail: "India has 400+ proptech startups but zero incubators backed by an active developer willing to deploy their technology on live sites." },
  { num: "02", issue: "No day-one enterprise customer", detail: "Investors expect enterprise readiness at seed stage. Without a reference client, B2B proptech founders spend 12-18 months proving a market exists." },
  { num: "03", issue: "No domain-specific infrastructure", detail: "Generic incubators can't provide construction site access, building sensor networks, or real estate data pipelines - the raw material of proptech." },
  { num: "04", issue: "No climate integration",        detail: "ESG mandates from institutional investors are accelerating. No Indian incubator is yet built specifically to produce net-positive outcomes." },
];

const fixItems = [
  { num: "01", fix: "the Developer's live portfolio = your lab", detail: "5M+ sq ft of active residential and commercial development. Real buildings, real tenants, real infrastructure - available from programme day one." },
  { num: "02", fix: "Signed LOI before you arrive",    detail: "Every admitted startup receives a letter of intent from the Developer to pilot their product before the programme even begins. Your commercial clock starts immediately." },
  { num: "03", fix: "Construction Robotics Hub",       detail: "A physical lab embedded inside a the Developer development site, purpose-built for hardware, IoT, and robotics founders who need real environments to test in." },
  { num: "04", fix: "Climate mandate as baseline",     detail: "Net-positive is not aspirational here - it is a selection criterion. Every company in our portfolio is ESG-aligned from the start." },
];

const differentiators = [
  { Icon: IconBuilding, title: "5M+ Sq Ft Live Laboratory",     desc: "Access to the Developer's active portfolio of residential towers, commercial properties, and mixed-use developments as a real testing environment - not a co-working space or simulation.", stat: "5M+", statLabel: "Sq ft of access" },
  { Icon: IconRocket,   title: "Commercial Commitment, Day One", desc: "A signed letter of intent to pilot your product on a live the Developer project is part of the programme offer. This is a binding commitment, not an introduction or a warm connection.", stat: "Day 1", statLabel: "Revenue potential" },
  { Icon: IconNetwork,  title: "Developer Credibility at Scale", desc: "Enterprise real estate buyers require proven performance inside a real project from a credible developer before procurement. BriqX gives you that reference anchor from day one.", stat: "12-18 mo", statLabel: "Head start on sales cycle" },
  { Icon: IconLeaf,     title: "ESG-Aligned from the Ground Up", desc: "Net-positive outcomes are a baseline requirement across every track. Companies admitted to BriqX have an ESG story built in - a requirement increasingly demanded by institutional capital.", stat: "100%", statLabel: "Portfolio net-positive" },
];

const hubItems = [
  "First right of refusal to deploy winning technologies portfolio-wide",
  "Equity stakes in breakthrough startups at early-stage valuations (2-8% per company)",
  "Positioning as India's most innovation-forward developer - a differentiator in premium segment sales",
  "Pipeline of proprietary technology built specifically for the Developer's asset types",
  "Alignment with ESG and institutional capital requirements",
];

export default function AboutPage() {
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
              <span className="code-tag">INCUBATOR // OUR_THESIS</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className={`${styles.heroTitle} display-lg`}>
                We Built BriqX Because We Were Tired of Buying Solutions That <span className="text-gradient-accent">Don&apos;t Work</span> on Real Sites.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={styles.heroSub}>
                BriqX is built on a simple premise: the biggest barrier to proptech adoption in
                India is not capital or talent - it&apos;s the absence of a developer willing to deploy
                unproven technology on a live site. We solve that from day one.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className={styles.heroCtas}>
                <Link href="/programs" className="btn btn-primary">Apply Now <IconArrow size={14}/></Link>
                <Link href="/roadmap" className="btn btn-secondary">5-Year Vision</Link>
              </div>
            </Reveal>
          </div>

          <div className="tech-guide-h" style={{ bottom: "0" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════
          THE GAP vs THE FIX (GAP ANALYSIS)
      ═══════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={styles.gapFixHeader}>
              <span className="section-eyebrow">The Problem We Solve</span>
              <h2 className="section-title">Where the Ecosystem Falls Short - and How We Fill It</h2>
            </div>
          </Reveal>

          <div className={styles.gapFixGrid}>
            
            {/* The Gap Column */}
            <Reveal className="card card-accent" style={{ background: "#FFFFFF", padding: "var(--s-6)" }}>
              <div className="crosshair cross-tl" />
              <div className="crosshair cross-tr" />
              <div className="crosshair cross-bl" />
              <div className="crosshair cross-br" />

              <div className={styles.gapFixHeading} style={{ borderBottomColor: "rgba(239, 68, 68, 0.15)" }}>
                <span className={styles.gapTag}>The Gap</span>
                <span className={styles.gapLabel}>What does not exist</span>
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)" }}>
                {gapItems.map((item, i) => (
                  <div key={item.num} className={styles.gapItem}>
                    <span className={styles.gapNum} style={{ color: "#EF4444" }}>{item.num}</span>
                    <div>
                      <div className={styles.gapIssue}>{item.issue}</div>
                      <div className={styles.gapDetail}>{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* The Fix Column */}
            <Reveal className="card card-accent" style={{ background: "#FFFFFF", padding: "var(--s-6)", borderLeft: "2px solid var(--accent)" }} delay={0.1}>
              <div className="crosshair cross-tl" />
              <div className="crosshair cross-tr" />
              <div className="crosshair cross-bl" />
              <div className="crosshair cross-br" />

              <div className={styles.gapFixHeading}>
                <span className={styles.fixTag}>The Fix</span>
                <span className={styles.fixLabel}>What BriqX provides</span>
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)" }}>
                {fixItems.map((item, i) => (
                  <div key={item.num} className={styles.fixItem}>
                    <span className={styles.fixNum} style={{ color: "var(--accent)" }}>{item.num}</span>
                    <div>
                      <div className={styles.fixIssue}>{item.fix}</div>
                      <div className={styles.fixDetail}>{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          DIFFERENTIATORS
      ═══════════════════════════════════ */}
      <section className={`section section-alt`}>
        <div className="container">
          <Reveal>
            <div className={styles.diffHeader}>
              <span className="section-eyebrow">Clear Differentiators</span>
              <h2 className="section-title">Structurally Impossible to Replicate Without Being an Active Developer</h2>
            </div>
          </Reveal>
          
          <div className={styles.diffGrid}>
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.1}>
                <div className={`card card-accent ${styles.diffCard}`} style={{ background: "#FFFFFF" }}>
                  <div className="crosshair cross-tl" />
                  <div className="crosshair cross-tr" />
                  <div className="crosshair cross-bl" />
                  <div className="crosshair cross-br" />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--s-4)" }}>
                    <span className="code-tag">DIFFERENTIATOR // 0{i + 1}</span>
                  </div>

                  <div className={styles.diffIcon}>
                    <d.Icon size={24}/>
                  </div>
                  <h3 className={styles.diffTitle}>{d.title}</h3>
                  <p className={styles.diffDesc}>{d.desc}</p>
                  
                  <div className={styles.diffStatBox}>
                    <span className={styles.diffStatVal}>{d.stat}</span>
                    <span className={styles.diffStatLabel}>{d.statLabel}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          the Developer SIDE
      ═══════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div className={styles.hubLayout}>
            
            <Reveal className={styles.hubLeft}>
              <span className="section-eyebrow">Why the Developer Does This</span>
              <h2 className="section-title">The Developer Gets as Much as the Founder</h2>
              <p className={styles.hubDesc}>
                BriqX is not a CSR initiative or a brand exercise. For the Developer, this is a
                strategic asset that earns financial returns, operational advantages, and
                a permanent competitive moat against developers who aren&apos;t building their own
                technology pipeline.
              </p>
              <Link href="/portfolio" className="btn btn-secondary" id="about-portfolio-link" style={{ width: "fit-content" }}>
                See Portfolio Strategy <IconArrow size={14}/>
              </Link>
            </Reveal>

            <Reveal delay={0.15} className={styles.hubRight}>
              <div className={`card card-accent ${styles.hubCard}`} style={{ background: "#FFFFFF" }}>
                <div className="crosshair cross-tl" />
                <div className="crosshair cross-tr" />
                <div className="crosshair cross-bl" />
                <div className="crosshair cross-br" />

                <div style={{ marginBottom: "var(--s-4)", borderBottom: "1px solid var(--border)", paddingBottom: "var(--s-3)" }}>
                  <span className="code-tag">RETURNS // HUBTOWN_COMMITMENTS</span>
                </div>

                <h3 className={styles.hubCardTitle} style={{ borderBottom: "none", paddingBottom: 0, marginBottom: "var(--s-3)" }}>
                  What the Developer Receives
                </h3>
                
                <ul className="check-list" style={{ marginBottom: "var(--s-5)" }}>
                  {hubItems.map((item) => (
                    <li key={item} className="check-item">
                      <span className="check-icon">
                        <IconCheck size={14}/>
                      </span>
                      <span style={{ fontSize: "0.9rem", color: "var(--tx-2)", fontWeight: "500" }}>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.hubCardMetrics}>
                  {[
                    { v: "25-30%", l: "Target IRR" },
                    { v: "2-8%",   l: "Equity per co." },
                    { v: "Y2",     l: "Fund launch" },
                  ].map((m) => (
                    <div key={m.l} className={styles.hubMetric}>
                      <span className={styles.hubMetricVal} style={{ color: "#0047FF" }}>{m.v}</span>
                      <span className={styles.hubMetricLabel}>{m.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>
    </>
  );
}
