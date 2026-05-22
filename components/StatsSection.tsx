import styles from "./StatsSection.module.css";

const stats = [
  {
    value: "$40.9Bn",
    growth: "→ $104.57Bn",
    label: "Global PropTech Market",
    sub: "2025 → 2034 · 11.9% CAGR",
    icon: "🌐",
  },
  {
    value: "₹100Bn",
    growth: "+9.6% CAGR",
    label: "Indian PropTech by 2030",
    sub: "Fastest growing segment",
    icon: "🇮🇳",
  },
  {
    value: "$16.7Bn",
    growth: "↑67.9% YoY",
    label: "VC & Private Credit",
    sub: "Infra tech since 2024",
    icon: "💰",
  },
  {
    value: "42%",
    growth: "vs 24% non-AI",
    label: "AI PropTech Growth",
    sub: "Double the average rate",
    icon: "🤖",
  },
];

export default function StatsSection() {
  return (
    <section className={styles.stats} id="market" aria-label="Market statistics">
      <div className={styles.statsBg} aria-hidden="true" />
      <div className="container">
        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`${styles.statCard} card`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.statIcon}>{stat.icon}</div>
              <div className={styles.statMain}>
                <span className={`stat-number gradient-text ${styles.statValue}`}>
                  {stat.value}
                </span>
                <span className={styles.statGrowth}>{stat.growth}</span>
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statSub}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
