import styles from "./PortfolioSection.module.css";

const competitors = [
  {
    name: "Brigade REAP",
    status: "Competitor",
    note: "100+ startups since 2016, 19 cohorts, ₹340Cr+ raised. Our one genuine competitor.",
    risk: "high",
  },
  {
    name: "MetaProp (Columbia)",
    status: "Global Benchmark",
    note: "2-week intensive, 200+ C-level mentors. World-recognized proptech accelerator.",
    risk: "low",
  },
  {
    name: "Pi Labs (Europe)",
    status: "Global Benchmark",
    note: "Europe's most active proptech VC with a 15-week growth programme.",
    risk: "low",
  },
  {
    name: "Colliers x Techstars",
    status: "Global Benchmark",
    note: "Corporate-accelerator model with 150+ mentors and direct client access.",
    risk: "low",
  },
];

const sourcingChannels = [
  {
    icon: "🎓",
    title: "Academic Pipeline",
    desc: "Formal partnerships with IIT Bombay, VJTI, CEPT Ahmedabad, SPA Delhi, and ICT Mumbai.",
  },
  {
    icon: "🌍",
    title: "Diaspora Return Programme",
    desc: "Indian-origin founders who built proptech companies in the US, UK, Singapore, and Middle East.",
  },
  {
    icon: "🔭",
    title: "Global Scout Network",
    desc: "10-15 Regional Scouts in NY, London, Singapore, Dubai, Tel Aviv, Berlin, and Nairobi.",
  },
  {
    icon: "🏗️",
    title: "Construction Site Discovery",
    desc: "Site engineers and contractors who've built workarounds solving real on-site problems.",
  },
  {
    icon: "📤",
    title: "Open Applications",
    desc: "Transparent selection rubric published publicly. Referral network across India's VC ecosystem.",
  },
  {
    icon: "🏢",
    title: "Corporate Spinout Track",
    desc: "Large companies partnering to create independent startups from internal R&D innovations.",
  },
];

export default function PortfolioSection() {
  return (
    <section
      className={`section ${styles.portfolio}`}
      id="portfolio"
      aria-label="Competitive landscape and sourcing"
    >
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="badge badge-cyan">Sourcing & Landscape</div>
          <h2 className={styles.title}>
            How We Find India&apos;s{" "}
            <span className="gradient-text">Next PropTech Leaders</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className={styles.layout}>
          {/* Sourcing channels */}
          <div>
            <h3 className={styles.sectionLabel}>Sourcing Strategy</h3>
            <div className={styles.sourcingGrid}>
              {sourcingChannels.map((ch) => (
                <div key={ch.title} className={`card ${styles.sourcingCard}`}>
                  <span className={styles.sourcingIcon}>{ch.icon}</span>
                  <div>
                    <h4 className={styles.sourcingTitle}>{ch.title}</h4>
                    <p className={styles.sourcingDesc}>{ch.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive landscape */}
          <div>
            <h3 className={styles.sectionLabel}>Competitive Landscape</h3>
            <div className={styles.competitorList}>
              {competitors.map((c) => (
                <div key={c.name} className={`${styles.competitorCard} ${c.risk === "high" ? styles.competitorHighRisk : ""}`}>
                  <div className={styles.competitorHeader}>
                    <span className={styles.competitorName}>{c.name}</span>
                    <span className={`badge ${c.risk === "high" ? "badge-gold" : "badge-cyan"}`}>
                      {c.status}
                    </span>
                  </div>
                  <p className={styles.competitorNote}>{c.note}</p>
                </div>
              ))}

              {/* Our advantage */}
              <div className={styles.advantageBox}>
                <div className={styles.advantageTitle}>
                  <span>🏆</span> Our Unfair Advantage
                </div>
                <p className={styles.advantageDesc}>
                  DLF, Godrej, Prestige, Brigade (separately from REAP), Oberoi,
                  and Piramal are running <strong>zero</strong> dedicated proptech
                  incubation programmes. We move first.
                </p>
              </div>
            </div>

            {/* Target metrics */}
            <div className={styles.targetMetrics}>
              <div className={styles.metricItem}>
                <span className={`stat-number gradient-text`}>30-40</span>
                <span className={styles.metricLabel}>Companies · Y1-Y3 Target</span>
              </div>
              <div className={styles.metricDivider} aria-hidden="true" />
              <div className={styles.metricItem}>
                <span className={`stat-number gradient-text`}>25-30%</span>
                <span className={styles.metricLabel}>Target IRR · 5Y Horizon</span>
              </div>
              <div className={styles.metricDivider} aria-hidden="true" />
              <div className={styles.metricItem}>
                <span className={`stat-number gradient-text`}>2-8%</span>
                <span className={styles.metricLabel}>Equity Per Company</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
