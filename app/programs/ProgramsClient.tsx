"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IconCheck, IconArrow, IconLayers, IconRocket, IconTrendUp, IconGlobe } from "@/components/Icons";
import * as Blueprint from "@/components/BlueprintGraphics";
import styles from "./programs.module.css";

const tracks = [
  {
    num: "01",
    Icon: IconRocket,
    Graphic: Blueprint.FloorplanLab,
    name: "Seed Track",
    stage: "Idea → MVP",
    duration: "6 months",
    desc: "For founders at the idea or pre-MVP stage who need infrastructure, mentorship, and a first pilot site to validate their concept inside a live environment.",
    support: [
      "Mentorship from the Developer's planning, construction & sales leadership",
      "Co-working space within a the Developer flagship development",
      "Access to live pilot sites for testing and validation",
      "Legal, accounting, and HR support on a shared-services basis",
    ],
    details: [
      "No developer-backed testbed? We provide 5M+ sq ft of live assets.",
      "Get direct validation from real building sensor networks and layout pipelines.",
      "Develop your MVP under actual engineering supervision.",
    ],
  },
  {
    num: "02",
    Icon: IconLayers,
    Graphic: Blueprint.LoiContract,
    name: "Build Track",
    stage: "MVP → First Revenue",
    duration: "6 months",
    desc: "For founders with a working product ready to deploy in a live environment and achieve first enterprise revenue with a real developer customer.",
    support: [
      "Seed funding or investment access (equity, convertible note, or grant)",
      "BD support and live the Developer site deployment",
      "Demo Day with 20+ institutional investor attendees",
      "Investor network introductions and fundraising support",
    ],
    details: [
      "Signed LOI before you arrive: Your commercial clock starts immediately.",
      "Direct integration into active residential and commercial building developments.",
      "Access to real real-estate transaction and occupancy data streams.",
    ],
  },
  {
    num: "03",
    Icon: IconTrendUp,
    Graphic: Blueprint.YieldChart,
    name: "Scale Track",
    stage: "Revenue → Institutional",
    duration: "6 months",
    desc: "For post-revenue founders ready for Series A preparation, national rollout, and strategic partnerships with large developers across India.",
    support: [
      "Follow-on capital facilitation and Series A introductions",
      "National rollout support with third-party developers",
      "Strategic partnership brokering across the Developer portfolio",
      "M&A advisory and corporate spinout pathways",
    ],
    details: [
      "Developer credibility at scale: reference client anchor from day one.",
      "Strategic distribution channels across institutional asset bases.",
      "Accelerated commercial scaling and corporate partnership frameworks.",
    ],
  },
  {
    num: "04",
    Icon: IconGlobe,
    Graphic: Blueprint.NetworkGlobe,
    name: "Deep Tech Residency",
    stage: "18-24 Month Runway",
    duration: "18-24 months",
    desc: "For founders working on hardware, materials science, robotics, AI infrastructure, and climate technology. Longer runway, lab access, domain partnerships.",
    support: [
      "Construction Robotics Hub and Materials Innovation Lab access",
      "Hardware and robotics pilot environments inside the Developer sites",
      "Extended mentorship with domain experts across construction & climate",
      "Dedicated physical environment designed for hardware founders",
    ],
    details: [
      "Access a physical laboratory embedded directly inside a the Developer construction site.",
      "Long-term physical validation cycles for complex robotics and carbon-capture tech.",
      "Close alignment with international proptech corridors and green mandates.",
    ],
  },
];

export default function ProgramsClient() {
  const [activeTab, setActiveTab] = useState(1); // Default to Build Track (index 1)

  const activeTrack = tracks[activeTab];
  const ActiveGraphic = activeTrack.Graphic;

  return (
    <div className={styles.clientContainer}>
      {/* Interactive Tabs */}
      <div className={styles.tabsWrapper}>
        <div className="crosshair cross-tl" />
        <div className="crosshair cross-tr" />
        <div className="crosshair cross-bl" />
        <div className="crosshair cross-br" />

        <div className={styles.tabsHeader}>
          <span className="code-tag">INCUBATOR // PILOT_SELECTOR</span>
          <span className={styles.tabsStatus}>[STATUS: SELECTION_ACTIVE]</span>
        </div>

        <div className={styles.tabsContainer}>
          {tracks.map((t, idx) => {
            const Icon = t.Icon;
            const isSelected = activeTab === idx;
            return (
              <button
                key={t.name}
                className={`${styles.tabBtn} ${isSelected ? styles.tabActive : ""}`}
                onClick={() => setActiveTab(idx)}
                type="button"
              >
                <span className={styles.tabNum}>{t.num}</span>
                <span className={styles.tabIcon}><Icon size={16} /></span>
                <span className={styles.tabName}>{t.name}</span>
                {isSelected && <span className={styles.pillIndicator} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Track Showcase */}
      <div className={styles.activeShowcase}>
        <div className="crosshair cross-tl" />
        <div className="crosshair cross-tr" />
        <div className="crosshair cross-bl" />
        <div className="crosshair cross-br" />

        <div className={styles.showcaseGrid}>
          {/* Left Graphic Panel */}
          <div className={styles.graphicPanel}>
            <div className={styles.graphicHeader}>
              <span className="code-tag">SIMULATION // 0{activeTab + 1}</span>
              <span className="code-tag">ACTIVE_MODE // DIAGNOSTICS</span>
            </div>
            <div className={styles.graphicContent}>
              <ActiveGraphic isHovered={true} />
            </div>
            <div className={styles.graphicFooter}>
              <span className={styles.monoLabel}>[FRAME_RATE: 60FPS]</span>
              <span className={styles.monoLabel}>[OBJECTIVE: PILOT_LAUNCH]</span>
            </div>
          </div>

          {/* Right Content Panel */}
          <div className={styles.contentPanel}>
            <div className={styles.contentHeader}>
              <span className={styles.stageBadge}>{activeTrack.stage}</span>
              <span className={styles.durationBadge}>{activeTrack.duration}</span>
            </div>

            <h2 className={styles.trackTitle}>{activeTrack.name}</h2>
            <p className={styles.trackDescription}>{activeTrack.desc}</p>

            <div className={styles.listsContainer}>
              {/* Program Support */}
              <div className={styles.supportBox}>
                <span className={styles.listHeading}>WHAT WE PROVIDE</span>
                <ul className={styles.checkList}>
                  {activeTrack.support.map((s, idx) => (
                    <li key={idx} className={styles.checkItem}>
                      <span className={styles.checkIcon}><IconCheck size={12} /></span>
                      <span className={styles.checkText}>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Program Details */}
              <div className={styles.detailsBox}>
                <span className={styles.listHeading}>TECHNICAL SPECIFICATION</span>
                <ul className={styles.specList}>
                  {activeTrack.details.map((d, idx) => (
                    <li key={idx} className={styles.specItem}>
                      <span className={styles.specBullet}>&gt;</span>
                      <span className={styles.specText}>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.actionRow}>
              <Link href="#apply" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                Apply for {activeTrack.name} <IconArrow size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
