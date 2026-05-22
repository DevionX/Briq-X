"use client";

import React, { useState } from "react";
import { IconFlag, IconCalendar, IconTarget, IconBuilding, IconArrow, IconCheck, IconRocket } from "@/components/Icons";
import styles from "./roadmap.module.css";

const phases = [
  {
    num: "PHASE // 01",
    tag: "Launch & Prove",
    dates: "Q1 - Q4 2026",
    Icon: IconFlag,
    title: "The Incubation Foundation",
    desc: "Establish the spatial laboratory infrastructure, configure legal templates, and pilot the first cohort.",
    status: "CURRENTLY_ACTIVE",
    progress: 75,
    goals: [
      {
        title: "Cohort 1 Launch",
        metric: "8-10 startups selected from 300+ applications",
        details: "Focusing on smart home IoT, real estate fintech, structural robotics, and materials sciences.",
        gate: "RERA_GATE_01 // COMPLETED",
      },
      {
        title: "Incubation Office Ops",
        metric: "Operational office within the Developer Flagship, Mumbai",
        details: "Equipped with high-performance computing, AR/VR engineering sandboxes, and dedicated team pods.",
        gate: "INFRA_GATE_02 // COMPLETED",
      },
      {
        title: "Robotics & Materials Lab",
        metric: "Construction Robotics Hub & Materials Sandbox fully functional",
        details: "Direct access to robotic arm controllers, structural stress test beds, and concrete composition tools.",
        gate: "LAB_GATE_03 // COMPLETED",
      },
      {
        title: "Cohort 1 Demo Day",
        metric: "20+ Institutional VCs & 10+ developer syndicates attending",
        details: "Warm introductory tracks, automated investment term-sheet drafting, and direct pilot commitments.",
        gate: "FINANCE_GATE_04 // ACTIVE",
      },
      {
        title: "Academic & Tech Alliances",
        metric: "Three strategic partnerships signed",
        details: "IIT Bombay (Robotics), VJTI (Materials Research), and MetaProp NYC (Global Scout Network pipelines).",
        gate: "ALLIANCE_GATE_05 // COMPLETED",
      },
      {
        title: "LOI Contract Conversion",
        metric: "Pilot LOIs converted to recurring developer revenue contracts",
        details: "At least 3 startups transitioning from free sandbox testing to paid active construction deployments.",
        gate: "REVENUE_GATE_06 // ACTIVE",
      },
    ],
  },
  {
    num: "PHASE // 02",
    tag: "Scale & Validate",
    dates: "2027 - 2028",
    Icon: IconCalendar,
    title: "Portfolio Acceleration",
    desc: "Scale the sourcing channels, launch dedicated ₹150-200Cr Fund I, and roll out cross-city developer pilots.",
    status: "GATED_AWAITING_P1",
    progress: 0,
    goals: [
      {
        title: "Portfolio Scaling",
        metric: "30-40 active portfolio startups across Seed & Scale tracks",
        details: "Expansion of support structures to cover deep engineering, growth hacking, and legal operations.",
        gate: "SCALE_GATE_01 // PENDING",
      },
      {
        title: "Fund I Closing",
        metric: "Dedicated ₹150-200Cr BriqX Investment Vehicle",
        details: "Providing follow-on Series A capital for top-performing Cohort graduates.",
        gate: "FINANCE_GATE_02 // PENDING",
      },
      {
        title: "National Pilot Rollout",
        metric: "Pune, Bangalore, Delhi NCR developer network access",
        details: "Onboarding 5 external mid-tier developers as paying operational sandbox partners.",
        gate: "LIAISON_GATE_03 // PENDING",
      },
      {
        title: "Strategic Exits",
        metric: "2 high-multiple portfolio exits or developer acqui-hires",
        details: "Demonstrating commercial returns and validation of incubated technology quality.",
        gate: "EXIT_GATE_04 // PENDING",
      },
      {
        title: "Corporate Spinout Tracks",
        metric: "3 major developers onboarding as paying incubation clients",
        details: "Direct licensing of BriqX sourcing pipelines to corporate real estate developers.",
        gate: "CORP_GATE_05 // PENDING",
      },
      {
        title: "India Gateway Programme",
        metric: "10 international startups entering the Indian market",
        details: "Specialized 90-day fast-track compliance, localized pilots, and joint ventures.",
        gate: "GLOBAL_GATE_06 // PENDING",
      },
    ],
  },
  {
    num: "PHASE // 03",
    tag: "Institutionalise",
    dates: "2029 - 2030",
    Icon: IconTarget,
    title: "Market Leadership",
    desc: "Cement reputation as India's premier PropTech incubator, close Fund II, and power 50%+ of the Developer operations.",
    status: "GATED_AWAITING_P2",
    progress: 0,
    goals: [
      {
        title: "Operational ROI Verification",
        metric: "60+ portfolio companies with audited construction site savings",
        details: "Proving material reduction in concrete waste, project scheduling slippage, and legal title friction.",
        gate: "AUDIT_GATE_01 // PENDING",
      },
      {
        title: "Fund II Launch",
        metric: "Closing Fund II at ₹400-500Cr with institutional LPs",
        details: "Backed by historical 25-30% IRR metrics demonstrated from Fund I portfolio.",
        gate: "FINANCE_GATE_02 // PENDING",
      },
      {
        title: "Brand Consolidation",
        metric: "#1 proptech brand in South Asia by deal value and volume",
        details: "Recognized standard for proptech testing and regulatory sandboxing.",
        gate: "BRAND_GATE_03 // PENDING",
      },
      {
        title: "BriqX Flagship Summit",
        metric: "500+ attendees annual real estate technology summit",
        details: "Gathering developer directors, global venture partners, and regulatory policymakers.",
        gate: "SUMMIT_GATE_04 // PENDING",
      },
      {
        title: "Government Policy Influence",
        metric: "NITI Aayog & RERA joint incubation sandboxes established",
        details: "Participating in national drafts for smart cities, automated land registry, and green building materials.",
        gate: "POLICY_GATE_05 // PENDING",
      },
      {
        title: "the Developer Operational Integration",
        metric: "50%+ of the Developer portfolio running alumni technology",
        details: "Seamless, permanent deployment across billing, property management, energy conservation, and building controls.",
        gate: "INTEGRATION_GATE_06 // PENDING",
      },
    ],
  },
];

export default function RoadmapClient() {
  const [selectedPhase, setSelectedPhase] = useState<number>(0);
  const [expandedGoal, setExpandedGoal] = useState<string | null>(null);

  const phase = phases[selectedPhase];

  return (
    <div className={styles.roadmapClient}>
      {/* ── Tabs selector (Phase Tracks) ── */}
      <div className={styles.trackNav}>
        {phases.map((p, idx) => {
          const isActive = selectedPhase === idx;
          return (
            <button
              key={p.num}
              onClick={() => {
                setSelectedPhase(idx);
                setExpandedGoal(null);
              }}
              className={`${styles.trackNavBtn} ${isActive ? styles.trackNavBtnActive : ""}`}
            >
              <div className={styles.trackNavNum}>{p.num}</div>
              <div className={styles.trackNavTag}>{p.tag}</div>
              <div className={styles.trackNavStatus}>
                {idx === 0 ? "[ ACTIVE // 75% ]" : "[ LOCKED // PENDING ]"}
              </div>
              {isActive && <div className={styles.trackNavIndicator} />}
            </button>
          );
        })}
      </div>

      {/* ── Active Phase Blueprint Details ── */}
      <div className={styles.phaseViewer}>
        <div className="crosshair cross-tl" />
        <div className="crosshair cross-tr" />
        <div className="crosshair cross-bl" />
        <div className="crosshair cross-br" />

        <div className={styles.viewerHeader}>
          <div className={styles.viewerTitleBlock}>
            <span className={styles.viewerPhaseNum}>{phase.num} // {phase.dates}</span>
            <h2 className={styles.viewerTitle}>{phase.title}</h2>
            <p className={styles.viewerDesc}>{phase.desc}</p>
          </div>
          
          <div className={styles.progressGaugeBlock}>
            <span className={styles.gaugeLabel}>PHASE MILESTONE COMPLETION</span>
            <div className={styles.gaugeTrack}>
              <div className={styles.gaugeBar} style={{ width: `${phase.progress}%` }} />
              <span className={styles.gaugeText}>{phase.progress}%</span>
            </div>
            <span className={styles.gaugeStatusLabel}>
              STATUS: {phase.status === "CURRENTLY_ACTIVE" ? "🟢 SYSTEM RUNNING // NO_ERRORS" : "🔒 GATED // AWAITING PRIOR PHASE"}
            </span>
          </div>
        </div>

        {/* Dynamic Timeline inside active Phase */}
        <div className={styles.milestonesSection}>
          <h3 className={styles.milestonesHeader}>[ SPATIAL MILESTONE BLUEPRINT GATES ]</h3>
          
          <div className={styles.goalsTimeline}>
            <div className={styles.goalsTimelineLine} />
            
            {phase.goals.map((g, idx) => {
              const isOpen = expandedGoal === g.title;
              const isCompleted = g.gate.includes("COMPLETED");
              return (
                <div
                  key={g.title}
                  className={`${styles.goalRow} ${isOpen ? styles.goalRowOpen : ""}`}
                  onClick={() => setExpandedGoal(isOpen ? null : g.title)}
                >
                  {/* Timeline bullet node */}
                  <div className={`${styles.goalNode} ${isCompleted ? styles.nodeCompleted : styles.nodeActive}`}>
                    {isCompleted ? (
                      <IconCheck size={10} />
                    ) : (
                      <span className={styles.pulsingDot} />
                    )}
                  </div>

                  <div className={styles.goalInfo}>
                    <div className={styles.goalHeader}>
                      <div>
                        <span className={styles.gateCode}>{g.gate}</span>
                        <h4 className={styles.goalTitle}>{g.title}</h4>
                      </div>
                      <span className={styles.expandCta}>
                        {isOpen ? "[ COLLAPSE DETAILS ]" : "[ INSPECT PARAMETERS ]"}
                      </span>
                    </div>

                    <p className={styles.goalMetric}>{g.metric}</p>

                    {isOpen && (
                      <div className={styles.goalDetailsSub}>
                        <div className={styles.detailsGrid}>
                          <div className={styles.detailsCol}>
                            <span className={styles.detailsLabel}>OPERATIONAL PARAMETERS & DESIGNS</span>
                            <p className={styles.detailsText}>{g.details}</p>
                          </div>
                          <div className={styles.detailsCol}>
                            <span className={styles.detailsLabel}>GATE SECURITY VERIFICATION</span>
                            <div className={styles.gateVerifyCard}>
                              <div className={styles.verifyRow}>
                                <span>RERA Compliance Check:</span>
                                <span style={{ color: isCompleted ? "var(--accent)" : "orange", fontWeight: 600 }}>
                                  {isCompleted ? "PASSED" : "PENDING // IN_REVIEW"}
                                </span>
                              </div>
                              <div className={styles.verifyRow}>
                                <span>Site Integration Pilot:</span>
                                <span style={{ color: isCompleted ? "var(--accent)" : "orange", fontWeight: 600 }}>
                                  {isCompleted ? "COMMITTED" : "AWAITING_COHORT_START"}
                                </span>
                              </div>
                              <div className={styles.verifyRow}>
                                <span>Legal Framework:</span>
                                <span style={{ color: isCompleted ? "var(--accent)" : "orange", fontWeight: 600 }}>
                                  {isCompleted ? "EXECUTED" : "DRAFTING // REVIEW"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
