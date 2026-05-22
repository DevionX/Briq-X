import styles from "./RoadmapSection.module.css";

const milestones = [
  {
    year: "Year 1",
    tag: "2026",
    status: "current",
    targets: [
      "First cohort of 8-10 startups selected and operational",
      "At least 3 pilot deployments live inside the Developer properties",
      "1 Demo Day with 20+ institutional investor attendees",
      "India Market Entry Gateway Programme launched",
    ],
  },
  {
    year: "Year 3",
    tag: "2028",
    status: "upcoming",
    targets: [
      "40+ companies through the programme",
      "5+ portfolio companies with active revenue from the Developer or third-party developers",
      "2+ companies at Series A stage",
      "Recognized as India's leading developer-backed proptech incubator",
    ],
  },
  {
    year: "Year 5",
    tag: "2030",
    status: "vision",
    targets: [
      "Self-sustaining fund-and-programme model",
      "Portfolio of 80+ companies with measurable enterprise value",
      "International proptech companies using the incubator as India market entry",
      "M&A and deeper partnership pipeline with major developers",
    ],
  },
];

const partnerRoles = [
  {
    party: "the Developer",
    icon: "🏙️",
    contributions: [
      "Real estate assets as live test environments",
      "Domain expertise and developer credibility",
      "Anchor tenant status for B2B startups",
      "Physical space within flagship development",
    ],
  },
  {
    party: "BriqX",
    icon: "⚡",
    contributions: [
      "Programme design and startup sourcing",
      "Cohort selection and mentorship network",
      "Investor relations and fundraising support",
      "Operational management and KPI tracking",
    ],
  },
  {
    party: "Together",
    icon: "🤝",
    contributions: [
      "Co-branded programme with shared economics",
      "Equity stakes, licensing, and event revenues",
      "Joint investment vehicle for future cohorts",
      "Governance framework and KPI tracking",
    ],
  },
];

export default function RoadmapSection() {
  return (
    <section
      className={`section ${styles.roadmap}`}
      id="roadmap"
      aria-label="Roadmap and partner roles"
    >
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="badge badge-cyan">Roadmap</div>
          <h2 className={styles.title}>
            From Launch to{" "}
            <span className="gradient-text">Market Leader</span>
          </h2>
          <p className={styles.subtitle}>
            A three-phase plan to build India&apos;s most impactful
            developer-backed proptech incubator - with measurable milestones at
            every stage.
          </p>
        </div>

        {/* Milestone timeline */}
        <div className={styles.timeline}>
          {milestones.map((m, i) => (
            <div
              key={m.year}
              className={`${styles.timelineItem} ${styles[`timelineItem_${m.status}`]}`}
            >
              {/* Connector */}
              {i < milestones.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <div className={styles.connectorLine} />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={styles.connectorArrow}>
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              )}

              <div className={styles.timelineCard}>
                <div className={styles.timelineYear}>
                  <span className={styles.yearLabel}>{m.year}</span>
                  <span className={`badge ${m.status === "current" ? "badge-cyan" : "badge-gold"}`}>
                    {m.tag}
                  </span>
                </div>
                <ul className={styles.targetList}>
                  {m.targets.map((t) => (
                    <li key={t} className={styles.targetItem}>
                      <span className={styles.targetDot} aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider" style={{ margin: "var(--space-2xl) 0" }} />

        {/* Partner roles */}
        <div className={styles.partnerHeader}>
          <div className="badge badge-cyan">Partner Structure</div>
          <h3 className={styles.partnerTitle}>
            What Each Party Brings to the Table
          </h3>
        </div>

        <div className={styles.partnerGrid}>
          {partnerRoles.map((p) => (
            <div key={p.party} className={`card ${styles.partnerCard}`}>
              <div className={styles.partnerCardHeader}>
                <span className={styles.partnerIcon}>{p.icon}</span>
                <h4 className={styles.partnerName}>{p.party}</h4>
              </div>
              <ul className={styles.contributionList}>
                {p.contributions.map((c) => (
                  <li key={c} className={styles.contributionItem}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
