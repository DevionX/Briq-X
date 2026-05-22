"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IconCheck, IconArrow } from "@/components/Icons";
import styles from "./portfolio.module.css";

const radarNodes = [
  // Sourcing Channels
  {
    id: "ac-pipe",
    category: "sourcing",
    name: "Academic Pipeline",
    location: "IIT Bombay · CEPT · SPA",
    type: "Structural / Talent Sourcing",
    desc: "Formal institutional partnerships providing a structured pipeline of deep-tech founders - PhD researchers, final-year engineers, and faculty spinouts.",
    status: "ACTIVE // CONTRACTED",
    x: 160 + 50 * Math.cos((30 * Math.PI) / 180),
    y: 90 + 50 * Math.sin((30 * Math.PI) / 180),
    metrics: ["10+ partner labs", "200+ target founders", "Direct tech transfer"],
  },
  {
    id: "diaspora",
    category: "sourcing",
    name: "Diaspora Return Programme",
    location: "US · UK · Singapore",
    type: "Global / Relocation",
    desc: "Indian-origin founders who have built PropTech and ConTech companies abroad and want to deploy in the world's fastest-growing real estate market.",
    status: "LAUNCHING // Q3 2026",
    x: 160 + 80 * Math.cos((120 * Math.PI) / 180),
    y: 90 + 80 * Math.sin((120 * Math.PI) / 180),
    metrics: ["50+ global inquiries", "Singapore corridor setup", "Dual-market pilots"],
  },
  {
    id: "scouts",
    category: "sourcing",
    name: "Global Scout Network",
    location: "NY · London · Singapore · Dubai",
    type: "Network / Referral",
    desc: "10-15 regional scouts who identify and vet founders in key global innovation hubs. Scouts receive referral fees or advisory equity.",
    status: "OPERATIONAL",
    x: 160 + 110 * Math.cos((210 * Math.PI) / 180),
    y: 90 + 110 * Math.sin((210 * Math.PI) / 180),
    metrics: ["12 active scouts", "US/UK pipeline open", "Weekly vetting syncs"],
  },
  {
    id: "site-disc",
    category: "sourcing",
    name: "Construction Site Discovery",
    location: "Live the Developer Sites",
    type: "Grassroots / Operational",
    desc: "The best proptech founders often are site engineers and contractors who have built custom workarounds to solve real on-site problems.",
    status: "ONGOING // SITE_INTEGRATED",
    x: 160 + 40 * Math.cos((290 * Math.PI) / 180),
    y: 90 + 40 * Math.sin((290 * Math.PI) / 180),
    metrics: ["5 active sites audited", "3 field prototypes flagged", "In-house incubation"],
  },
  // Competitors
  {
    id: "reap",
    category: "competitor",
    name: "Brigade REAP",
    location: "Bengaluru, India",
    type: "Closest Competitor / Accelerator",
    desc: "India's pioneer PropTech accelerator. 100+ startups since 2016. High brand authority in Bengaluru, but limited live-site developer deployment opportunities.",
    status: "BENCHMARK // RIVAL",
    x: 160 + 65 * Math.cos((75 * Math.PI) / 180),
    y: 90 + 65 * Math.sin((75 * Math.PI) / 180),
    metrics: ["100+ startups since 2016", "19 cohorts completed", "₹340Cr+ portfolio funding"],
  },
  {
    id: "metaprop",
    category: "competitor",
    name: "MetaProp (Columbia)",
    location: "New York, USA",
    type: "Global Benchmark / VC Accelerator",
    desc: "The global benchmark in PropTech acceleration. Backed by Columbia University. High C-suite mentorship, but no physical site integration in India.",
    status: "BENCHMARK",
    x: 160 + 95 * Math.cos((160 * Math.PI) / 180),
    y: 90 + 95 * Math.sin((160 * Math.PI) / 180),
    metrics: ["$150M+ AUM", "200+ C-level mentors", "Global sovereign backers"],
  },
  {
    id: "pilabs",
    category: "competitor",
    name: "Pi Labs (Europe)",
    location: "London, UK",
    type: "Global Benchmark / Seed Fund",
    desc: "Europe's most active PropTech VC. Combined VC + accelerator model. Confirms the immense yield potential of early-stage proptech investments.",
    status: "BENCHMARK",
    x: 160 + 115 * Math.cos((330 * Math.PI) / 180),
    y: 90 + 115 * Math.sin((330 * Math.PI) / 180),
    metrics: ["80+ portfolio companies", "Global growth syllabus", "Direct capital deployment"],
  },
];

export default function PortfolioClient() {
  const [filter, setFilter] = useState<"all" | "sourcing" | "competitor">("all");
  const [activeNodeId, setActiveNodeId] = useState<string>("reap");

  const filteredNodes = radarNodes.filter(
    (n) => filter === "all" || n.category === filter
  );

  const activeNode = radarNodes.find((n) => n.id === activeNodeId) || radarNodes[0];

  return (
    <div className={styles.clientContainer}>
      {/* Category Filter Tabs */}
      <div className={styles.filterBar}>
        <div className={styles.filterWrapper}>
          <button
            className={`${styles.filterBtn} ${filter === "all" ? styles.filterActive : ""}`}
            onClick={() => setFilter("all")}
            type="button"
          >
            [ALL // RADAR]
          </button>
          <button
            className={`${styles.filterBtn} ${filter === "sourcing" ? styles.filterActive : ""}`}
            onClick={() => setFilter("sourcing")}
            type="button"
          >
            [SOURCING_CHANNELS]
          </button>
          <button
            className={`${styles.filterBtn} ${filter === "competitor" ? styles.filterActive : ""}`}
            onClick={() => setFilter("competitor")}
            type="button"
          >
            [COMPETITIVE_LANDSCAPE]
          </button>
        </div>
        <span className={styles.systemStatus}>[SCANNER_ACTIVE // FREQ_5.8GHZ]</span>
      </div>

      {/* Main Grid: Radar Screen + Technical Dossier Card */}
      <div className={styles.radarLayout}>
        {/* Left Side: Animated Radar Screen */}
        <div className={styles.radarScreen}>
          <div className="crosshair cross-tl" />
          <div className="crosshair cross-tr" />
          <div className="crosshair cross-bl" />
          <div className="crosshair cross-br" />

          <div className={styles.radarHeader}>
            <span className="code-tag">DEAL_FLOW_RADAR // PROJECTIONS</span>
            <span className={styles.liveClock}>COORDINATE_GRID</span>
          </div>

          <div className={styles.radarContainer}>
            <svg className={styles.radarSvg} viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Radar Coordinate rings */}
              <circle cx="160" cy="90" r="120" stroke="rgba(0, 71, 255, 0.04)" strokeWidth="1" />
              <circle cx="160" cy="90" r="95" stroke="rgba(0, 71, 255, 0.06)" strokeWidth="1" />
              <circle cx="160" cy="90" r="65" stroke="rgba(0, 71, 255, 0.08)" strokeWidth="1" />
              <circle cx="160" cy="90" r="40" stroke="rgba(0, 71, 255, 0.1)" strokeWidth="1" />
              <circle cx="160" cy="90" r="15" stroke="rgba(0, 71, 255, 0.15)" strokeWidth="1" />

              {/* Crosshair axis lines */}
              <line x1="40" y1="90" x2="280" y2="90" stroke="rgba(15, 23, 42, 0.04)" strokeWidth="1.5" strokeDasharray="2 2" />
              <line x1="160" y1="15" x2="160" y2="165" stroke="rgba(15, 23, 42, 0.04)" strokeWidth="1.5" strokeDasharray="2 2" />

              {/* Diagonal polar reference lines */}
              <line x1="75" y1="40" x2="245" y2="140" stroke="rgba(15, 23, 42, 0.02)" strokeWidth="1" />
              <line x1="75" y1="140" x2="245" y2="40" stroke="rgba(15, 23, 42, 0.02)" strokeWidth="1" />

              {/* Sweeping Radar beam */}
              <path 
                d="M160 90 L160 -30 A120 120 0 0 1 244 5 A120 120 0 0 1 264 42 L160 90 Z" 
                fill="url(#radarGradient)" 
                className="anim-radar" 
                style={{ transformOrigin: "160px 90px" }}
              />

              {/* Gradients */}
              <defs>
                <linearGradient id="radarGradient" x1="160" y1="90" x2="264" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(0, 71, 255, 0)" />
                  <stop offset="50%" stopColor="rgba(0, 71, 255, 0.02)" />
                  <stop offset="100%" stopColor="rgba(0, 71, 255, 0.08)" />
                </linearGradient>
              </defs>

              {/* Radar Nodes */}
              {radarNodes.map((node) => {
                const isActive = activeNodeId === node.id;
                const isFilteredOut = filter !== "all" && node.category !== filter;

                return (
                  <g 
                    key={node.id} 
                    className={`${styles.radarNode} ${isActive ? styles.nodeActive : ""} ${isFilteredOut ? styles.nodeHidden : ""}`}
                    onClick={() => !isFilteredOut && setActiveNodeId(node.id)}
                    style={{ cursor: isFilteredOut ? "default" : "pointer" }}
                  >
                    {/* Ring indicator for active node */}
                    {isActive && (
                      <circle cx={node.x} cy={node.y} r="8" stroke="#0047FF" strokeWidth="0.75" className="anim-sonar" />
                    )}
                    {/* Inner solid ping dot */}
                    <circle 
                      cx={node.x} 
                      cy={node.y} 
                      r={isActive ? "4" : "3.5"} 
                      fill={isActive ? "#0047FF" : node.category === "sourcing" ? "#0F172A" : "#64748B"} 
                      opacity={isFilteredOut ? 0.05 : 1}
                      style={{ transition: "all 0.3s" }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className={styles.radarFooter}>
            <span className="code-tag">RADAR_SWEEP // ACTIVE</span>
            <span className="code-tag">PING_COUNT // {filteredNodes.length}_TARGETS</span>
          </div>
        </div>

        {/* Right Side: Technical Dossier Card */}
        <div className={styles.dossierCard}>
          <div className="crosshair cross-tl" />
          <div className="crosshair cross-tr" />
          <div className="crosshair cross-bl" />
          <div className="crosshair cross-br" />

          <div className={styles.dossierHeader}>
            <span className="code-tag">DOSSIER // {activeNode.status}</span>
            <span className={styles.dossierCategory}>{activeNode.category.toUpperCase()}</span>
          </div>

          <div className={styles.dossierBody}>
            <div className={styles.dossierTop}>
              <div>
                <h3 className={styles.dossierName}>{activeNode.name}</h3>
                <p className={styles.dossierLocation}>{activeNode.location}</p>
              </div>
              <span className={styles.dossierType}>{activeNode.type}</span>
            </div>

            <p className={styles.dossierDesc}>{activeNode.desc}</p>

            <div className={styles.dossierMetrics}>
              <span className={styles.metricsLabel}>KEY SPECIFICATION / HISTORICAL BENCHMARKS</span>
              <ul className={styles.metricsList}>
                {activeNode.metrics.map((m, idx) => (
                  <li key={idx} className={styles.metricItem}>
                    <span className={styles.checkIcon}><IconCheck size={12} /></span>
                    <span className={styles.metricText}>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.dossierFooter}>
            <span className={styles.monoFooterLabel}>[SOURCE: BriqX INTEL]</span>
            <span className={styles.monoFooterLabel}>[TARGET: COHORT_01]</span>
          </div>
        </div>
      </div>
    </div>
  );
}
