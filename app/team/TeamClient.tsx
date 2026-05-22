"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IconLinkedin, IconBuilding, IconArrow, IconUsers, IconGlobe, IconCheck, IconTarget } from "@/components/Icons";
import styles from "./team.module.css";

// Personnel data with deep technical telemetry for spatial blueprint UI
const leaders = [
  {
    name: "Hari Acharya",
    role: "Managing Director, BriqX",
    bio: "Former Head of Innovation at a Tier-1 Indian developer. 14+ years across real estate development, VC, and startup strategy.",
    img: "/team/hari.jpg",
    li: "https://linkedin.com/in/hariacharya",
    nodeCode: "NODE // HA_01_MD",
    metrics: [
      { name: "PropTech VC", score: 95 },
      { name: "Real Estate Dev", score: 98 },
      { name: "Regulatory RERA", score: 92 },
      { name: "ConTech Automation", score: 90 },
    ],
    dossier: {
      clearance: "LEVEL_05 // EXECUTIVE",
      sourcingPower: "MAXIMUM (9.9/10)",
      pilotsOverseen: 14,
      primaryFocus: "Fund Alignment, Global Venture Alliances, Flagship Pilots",
      deployments: ["the Developer Sunstone", "BLK-7 Construction Hub", "Blume PropTech Lab"],
    }
  },
  {
    name: "Meera Shenoy",
    role: "Head of Portfolio & Investments",
    bio: "10 years with Blume Ventures and Prime Venture Partners. Specialist in early-stage proptech and construction tech.",
    img: "/team/meera.jpg",
    li: "https://linkedin.com/in/meerashenoy",
    nodeCode: "NODE // MS_02_PI",
    metrics: [
      { name: "Deal Flow Sourcing", score: 98 },
      { name: "Cap Table Models", score: 96 },
      { name: "Valuation Metrics", score: 94 },
      { name: "Early PropTech", score: 95 },
    ],
    dossier: {
      clearance: "LEVEL_04 // PORTFOLIO_LEAD",
      sourcingPower: "ADVANCED (9.5/10)",
      pilotsOverseen: 18,
      primaryFocus: "Investment Governance, Founders Dilution Models, Deal Pipeline",
      deployments: ["Prime VC PropTech Hub", "Blume Early Fund I & II", "Blume Scout Network"],
    }
  },
  {
    name: "Rohan Desai",
    role: "Head of Partnerships & Growth",
    bio: "25 years at the Developer. Leads partnership development, enterprise pilot access, and corporate deal flow.",
    img: "/team/rohan.jpg",
    li: "https://linkedin.com/in/rohandesai",
    nodeCode: "NODE // RD_03_PG",
    metrics: [
      { name: "Enterprise Sourcing", score: 99 },
      { name: "Growth Engineering", score: 94 },
      { name: "Corporate Sales", score: 97 },
      { name: "RERA Legal Ops", score: 91 },
    ],
    dossier: {
      clearance: "LEVEL_05 // LIAISON",
      sourcingPower: "MAXIMUM (9.8/10)",
      pilotsOverseen: 22,
      primaryFocus: "Enterprise Pilot Deployments, Developer Partnerships, RERA Compliance",
      deployments: ["the Developer Mumbai Flagship", "the Developer Pune Rising City", "India Gateway Dev"],
    }
  },
];

const advisors = [
  {
    role: "the Developer Developer Liaison",
    domain: "Construction · Planning",
    note: "Senior leaders from the Developer embedded in the programme to provide direct access to live sites, project data, and development operations.",
    spec: "LIVE_SITE_ACCESS // UNLIMITED",
    focusProjects: ["the Developer Seasons", "the Developer Premiere", "Rising City Pune"],
    weeklyAllocation: "4.5 Hrs / startup track",
    validationScore: "9.9 / 10",
  },
  {
    role: "PropTech VC Advisor",
    domain: "Venture Capital",
    note: "Representatives from Blume Ventures, Elevation Capital, and Prime Venture Partners providing investor-lens mentorship and warm introductions.",
    spec: "INVESTOR_DUE_DILIGENCE // EMBEDDED",
    focusProjects: ["Blume Seed Funds", "Elevation ConTech Portfolio", "Prime Early Tracks"],
    weeklyAllocation: "3.0 Hrs / startup track",
    validationScore: "9.7 / 10",
  },
  {
    role: "Legal & Compliance Advisor",
    domain: "RERA · GST · Land Title",
    note: "Senior real estate counsel advising startups on RERA compliance, GST structuring, land title complexity, and contract frameworks.",
    spec: "RERA_REGULATORY_AUDIT // SYSTEMATIC",
    focusProjects: ["GST Structural Compliance", "Land Title Deeds Verification", "LOI Drafting Models"],
    weeklyAllocation: "4.0 Hrs / startup track",
    validationScore: "9.8 / 10",
  },
  {
    role: "Technology Partner",
    domain: "AI · IoT · Architecture",
    note: "CTO-level experts embedded across programme tracks to provide deep technical guidance on AI, IoT, and digital twin infrastructure.",
    spec: "HARDWARE_IOT_SANDBOX // ACTIVE",
    focusProjects: ["Edge AI Camera Pilots", "HVAC Smart Valves Setup", "BIM Integration Lab"],
    weeklyAllocation: "5.0 Hrs / startup track",
    validationScore: "9.6 / 10",
  },
  {
    role: "Global Scout Network",
    domain: "NY · London · Singapore",
    note: "10-15 regional scouts across key global markets identifying the best international proptech talent and channeling it into BriqX.",
    spec: "SCOUT_DEPLOYMENT_ZONE // GLOBAL",
    focusProjects: ["MetaProp Sourcing NY", "Pi Labs London Pipeline", "SG Innovations SG"],
    weeklyAllocation: "Variable (Scout network)",
    validationScore: "9.5 / 10",
  },
  {
    role: "Climate & ESG Advisor",
    domain: "Sustainability · Green Tech",
    note: "LEED-certified experts and institutional ESG specialists advising on net-positive design, carbon measurement, and green certifications.",
    spec: "ESG_CARBON_METRIC_AUDIT // LEVEL_04",
    focusProjects: ["LEED Gold Certification Pilots", "Carbon Accounting Engines", "Net-Zero Materials Sourcing"],
    weeklyAllocation: "3.5 Hrs / startup track",
    validationScore: "9.8 / 10",
  },
];

// Beautiful abstract wireframe coordinates avatar generator so we do not have missing photo errors
const BlueprintAvatar = ({ seed }: { seed: string }) => {
  return (
    <svg className={styles.avatarSvg} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`glow-${seed}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0047FF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0047FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Background glow */}
      <circle cx="60" cy="60" r="50" fill={`url(#glow-${seed})`} />
      {/* Blueprint grid lines */}
      <line x1="10" y1="60" x2="110" y2="60" stroke="#0047FF" strokeWidth="0.5" strokeDasharray="3,3" strokeOpacity="0.4" />
      <line x1="60" y1="10" x2="60" y2="110" stroke="#0047FF" strokeWidth="0.5" strokeDasharray="3,3" strokeOpacity="0.4" />
      <circle cx="60" cy="60" r="40" fill="none" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.3" />
      <circle cx="60" cy="60" r="25" fill="none" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" strokeDasharray="4,2" />
      
      {/* Spatial Blueprint Wireframe Drawing */}
      {seed === "Hari Acharya" && (
        <>
          <polygon points="60,20 95,80 25,80" fill="none" stroke="#0047FF" strokeWidth="1" />
          <circle cx="60" cy="50" r="8" fill="none" stroke="#0047FF" strokeWidth="1.5" />
          <line x1="60" y1="20" x2="60" y2="80" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="60" y1="60" x2="95" y2="80" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="60" y1="60" x2="25" y2="80" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <circle cx="60" cy="20" r="2" fill="#0047FF" />
          <circle cx="95" cy="80" r="2" fill="#0047FF" />
          <circle cx="25" cy="80" r="2" fill="#0047FF" />
        </>
      )}
      {seed === "Meera Shenoy" && (
        <>
          <rect x="30" y="30" width="60" height="60" fill="none" stroke="#0047FF" strokeWidth="1" />
          <circle cx="60" cy="60" r="18" fill="none" stroke="#0047FF" strokeWidth="1" strokeDasharray="5,2" />
          <line x1="30" y1="30" x2="90" y2="90" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="90" y1="30" x2="30" y2="90" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <circle cx="30" cy="30" r="2" fill="#0047FF" />
          <circle cx="90" cy="30" r="2" fill="#0047FF" />
          <circle cx="30" cy="90" r="2" fill="#0047FF" />
          <circle cx="90" cy="90" r="2" fill="#0047FF" />
        </>
      )}
      {seed === "Rohan Desai" && (
        <>
          <circle cx="60" cy="60" r="30" fill="none" stroke="#0047FF" strokeWidth="1" />
          <polygon points="60,30 85,55 60,80 35,55" fill="none" stroke="#0047FF" strokeWidth="1" />
          <line x1="60" y1="30" x2="60" y2="80" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="35" y1="55" x2="85" y2="55" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" />
          <circle cx="60" cy="30" r="2" fill="#0047FF" />
          <circle cx="85" cy="55" r="2" fill="#0047FF" />
          <circle cx="60" cy="80" r="2" fill="#0047FF" />
          <circle cx="35" cy="55" r="2" fill="#0047FF" />
        </>
      )}

      {/* Target Crosshairs */}
      <path d="M 5 5 L 15 5 M 5 5 L 5 15" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" fill="none" />
      <path d="M 115 5 L 105 5 M 115 5 L 115 15" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" fill="none" />
      <path d="M 5 115 L 15 115 M 5 115 L 5 105" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" fill="none" />
      <path d="M 115 115 L 105 115 M 115 115 L 115 105" stroke="#0047FF" strokeWidth="0.5" strokeOpacity="0.5" fill="none" />
      
      {/* Live sweeping radar vector line */}
      <line x1="60" y1="60" x2="105" y2="30" stroke="#0047FF" strokeWidth="0.75" className="anim-radar" />
    </svg>
  );
};

export default function TeamClient() {
  const [activeTab, setActiveTab] = useState<"all" | "leaders" | "advisors">("all");
  const [selectedLeader, setSelectedLeader] = useState<typeof leaders[0] | null>(null);
  const [expandedAdvisor, setExpandedAdvisor] = useState<number | null>(null);

  const filteredLeaders = activeTab === "all" || activeTab === "leaders" ? leaders : [];
  const filteredAdvisors = activeTab === "all" || activeTab === "advisors" ? advisors : [];

  return (
    <div className={styles.clientContainer}>
      {/* Technical Telemetry Header Banner */}
      <div className={styles.telemetryBanner}>
        <div className="crosshair cross-tl" />
        <div className="crosshair cross-tr" />
        <div className="crosshair cross-bl" />
        <div className="crosshair cross-br" />
        <div className={styles.telemetryContent}>
          <span className={styles.telemetryTag}>[SYS_NODE // MUM_TEAM_ROSTER]</span>
          <span className={styles.telemetryStatus}>COHORT_01_ACTIVE // VERIFIED_NODES: {leaders.length + advisors.length}</span>
        </div>
      </div>

      {/* Tabs Filter Bar */}
      <div className={styles.filterTrack}>
        <button
          onClick={() => setActiveTab("all")}
          className={`${styles.filterBtn} ${activeTab === "all" ? styles.activeFilter : ""}`}
        >
          [ 00 // ALL NODES ]
        </button>
        <button
          onClick={() => setActiveTab("leaders")}
          className={`${styles.filterBtn} ${activeTab === "leaders" ? styles.activeFilter : ""}`}
        >
          [ 01 // LEADERSHIP DIRECTORATE ]
        </button>
        <button
          onClick={() => setActiveTab("advisors")}
          className={`${styles.filterBtn} ${activeTab === "advisors" ? styles.activeFilter : ""}`}
        >
          [ 02 // EMBEDDED PRACTITIONERS ]
        </button>
      </div>

      <div className={styles.viewLayout}>
        {/* Main grid of personnel cards */}
        <div className={styles.gridSection}>
          {filteredLeaders.length > 0 && (
            <div className={styles.subCategoryBlock}>
              <h2 className={styles.categoryHeader}>
                <span className="code-tag">INCUBATOR_DIRECTORATE</span>
              </h2>
              <div className={styles.leadersGrid}>
                {filteredLeaders.map((p) => {
                  const isSelected = selectedLeader?.name === p.name;
                  return (
                    <div
                      key={p.name}
                      className={`card ${styles.personCard} ${isSelected ? styles.cardSelected : ""}`}
                      onClick={() => setSelectedLeader(p)}
                    >
                      <div className="crosshair cross-tl" />
                      <div className="crosshair cross-tr" />
                      <div className="crosshair cross-bl" />
                      <div className="crosshair cross-br" />
                      
                      <div className={styles.avatarHeader}>
                        <div className={styles.avatarWrap}>
                          <BlueprintAvatar seed={p.name} />
                        </div>
                        <div className={styles.personCodeBadge}>{p.nodeCode}</div>
                      </div>

                      <div className={styles.personInfo}>
                        <div className={styles.personTop}>
                          <div>
                            <h3 className={styles.personName}>{p.name}</h3>
                            <p className={styles.personRole}>{p.role}</p>
                          </div>
                          <a
                            href={p.li}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                            aria-label={`${p.name} LinkedIn`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <IconLinkedin size={18} />
                          </a>
                        </div>
                        <p className={styles.personBio}>{p.bio}</p>

                        <div className={styles.miniMetricsBlock}>
                          {p.metrics.slice(0, 2).map((m) => (
                            <div key={m.name} className={styles.miniMetric}>
                              <span className={styles.miniMetricName}>{m.name}</span>
                              <div className={styles.miniBarContainer}>
                                <div className={styles.miniBar} style={{ width: `${m.score}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className={styles.inspectCta}>
                          <span>[ INSPECT BLUEPRINT DOSSIER ]</span>
                          <span className={styles.inspectArrow} style={{ display: "inline-flex" }}>
                            <IconArrow size={12} />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {filteredAdvisors.length > 0 && (
            <div className={styles.subCategoryBlock} style={{ marginTop: "var(--s-7)" }}>
              <h2 className={styles.categoryHeader}>
                <span className="code-tag">EMBEDDED_ADVISORS_SCOUTS</span>
              </h2>
              <div className={styles.advisorsGrid}>
                {filteredAdvisors.map((a, i) => {
                  const isExpanded = expandedAdvisor === i;
                  return (
                    <div
                      key={a.role}
                      className={`card ${styles.advisorCard} ${isExpanded ? styles.advisorCardExpanded : ""}`}
                      onClick={() => setExpandedAdvisor(isExpanded ? null : i)}
                    >
                      <div className="crosshair cross-tl" />
                      <div className="crosshair cross-tr" />
                      <div className="crosshair cross-bl" />
                      <div className="crosshair cross-br" />

                      <div className={styles.advisorTopRow}>
                        <div className="icon-wrap" style={{ color: "var(--icon-color)", background: "var(--bg-subtle)" }}>
                          <IconUsers size={18} />
                        </div>
                        <div className={styles.advisorHeaderInfo}>
                          <h3 className={styles.advisorRole}>{a.role}</h3>
                          <span className={`badge ${styles.domainBadge}`}>{a.domain}</span>
                        </div>
                      </div>

                      <p className={styles.advisorNote}>{a.note}</p>

                      <div className={styles.advisorTelemetryRow}>
                        <span className={styles.advisorSpecCode}>{a.spec}</span>
                        <div className={styles.advisorExpandIndicator}>
                          {isExpanded ? "[ COLLAPSE SPECS ]" : "[ EXPAND TECHNICAL SPECS ]"}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className={styles.advisorSubSheet}>
                          <div className={styles.subSheetGrid}>
                            <div className={styles.subSheetCol}>
                              <span className={styles.subSheetLabel}>WEEKLY FOUNDER ALLOCATION</span>
                              <span className={styles.subSheetVal}>{a.weeklyAllocation}</span>
                            </div>
                            <div className={styles.subSheetCol}>
                              <span className={styles.subSheetLabel}>PILOT VALIDATION INDEX</span>
                              <span className={styles.subSheetVal} style={{ color: "var(--accent)" }}>{a.validationScore}</span>
                            </div>
                          </div>
                          
                          <div className={styles.focusProjectsBlock}>
                            <span className={styles.subSheetLabel}>ACTIVE SUPPORT FOCUSES / PROJECTS</span>
                            <div className={styles.projectPills}>
                              {a.focusProjects.map((p, idx) => (
                                <span key={idx} className={styles.projectPill}>
                                  <span style={{ marginRight: 4, color: "var(--accent)", display: "inline-flex", alignItems: "center" }}>
                                    <IconCheck size={10} />
                                  </span>
                                  {p}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Technical Dossier Detail Panel (Desktop Sticky / Mobile Drawer) */}
        <div className={`${styles.dossierColumn} ${selectedLeader ? styles.dossierOpen : ""}`}>
          <div className={styles.dossierSticky}>
            {selectedLeader ? (
              <div className={styles.dossierSheet}>
                <div className="crosshair cross-tl" />
                <div className="crosshair cross-tr" />
                <div className="crosshair cross-bl" />
                <div className="crosshair cross-br" />
                
                <button className={styles.closeDossierBtn} onClick={() => setSelectedLeader(null)}>
                  [ CLOSE SPECS // X ]
                </button>

                <div className={styles.dossierHeader}>
                  <span className={styles.dossierSystemLabel}>SYSTEM_DOSSIER // DATA_ENTRY</span>
                  <h3 className={styles.dossierName}>{selectedLeader.name}</h3>
                  <p className={styles.dossierRole}>{selectedLeader.role}</p>
                </div>

                <div className={styles.dossierTelemetryBlock}>
                  <div className={styles.dossierTelemetryItem}>
                    <span className={styles.dossierTeleLabel}>CLEARANCE CODE</span>
                    <span className={styles.dossierTeleVal}>{selectedLeader.dossier.clearance}</span>
                  </div>
                  <div className={styles.dossierTelemetryItem}>
                    <span className={styles.dossierTeleLabel}>SOURCING DEPLOY ZONE</span>
                    <span className={styles.dossierTeleVal}>{selectedLeader.dossier.sourcingPower}</span>
                  </div>
                  <div className={styles.dossierTelemetryItem}>
                    <span className={styles.dossierTeleLabel}>ACTIVE PILOTS OVERSEEN</span>
                    <span className={styles.dossierTeleVal} style={{ color: "var(--accent)", fontWeight: 700 }}>
                      {selectedLeader.dossier.pilotsOverseen} NODES ACTIVE
                    </span>
                  </div>
                </div>

                <div className={styles.dossierMatrixSection}>
                  <h4 className={styles.matrixTitle}>PROPTECH SKILLS MATRIX BLUEPRINT</h4>
                  <div className={styles.matrixMetrics}>
                    {selectedLeader.metrics.map((m) => (
                      <div key={m.name} className={styles.matrixMetric}>
                        <div className={styles.matrixMetricTop}>
                          <span className={styles.matrixMetricName}>{m.name}</span>
                          <span className={styles.matrixMetricVal}>{m.score}%</span>
                        </div>
                        <div className={styles.matrixMetricBar}>
                          <div className={styles.matrixMetricBarInner} style={{ width: `${m.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.dossierScopeSection}>
                  <h4 className={styles.matrixTitle}>PRIMARY STRATEGIC MANDATE</h4>
                  <p className={styles.scopeDesc}>{selectedLeader.dossier.primaryFocus}</p>
                </div>

                <div className={styles.dossierDeploySection}>
                  <h4 className={styles.matrixTitle}>REPRESENTATIVE DEPLOYMENTS</h4>
                  <ul className={styles.deployList}>
                    {selectedLeader.dossier.deployments.map((d, index) => (
                      <li key={index} className={styles.deployItem}>
                        <span style={{ color: "var(--accent)", flexShrink: 0, display: "inline-flex", alignItems: "center" }}>
                          <IconTarget size={12} />
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className={styles.emptyDossier}>
                <div className="crosshair cross-tl" />
                <div className="crosshair cross-tr" />
                <div className="crosshair cross-bl" />
                <div className="crosshair cross-br" />
                <div className={styles.emptyDossierGrid} />
                <div className={styles.emptyDossierText}>
                  <div className={styles.emptyIcon}>+</div>
                  <p>SELECT A LEADERSHIP NODE TO RUN FULL SPATIAL TECHNICAL BLUEPRINT SPECTRAL DOSSIER ANALYSIS</p>
                  <span className={styles.emptyTelemetry}>[ SYSTEM_MONITOR // STATUS_AWAITING_INPUT ]</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
