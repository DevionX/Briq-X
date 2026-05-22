import styles from "./FocusSection.module.css";

const focusAreas = [
  {
    icon: "🤖",
    title: "Agentic AI for Real Estate",
    desc: "Portfolio monitoring, occupancy tracking, maintenance scheduling, and rent optimization. Startups that automate the operating layer.",
    tags: ["AI", "Operations"],
  },
  {
    icon: "🏢",
    title: "Smart Buildings & IoT",
    desc: "Connected buildings managing energy, access, security, and tenant experience autonomously across residential and commercial.",
    tags: ["IoT", "Infrastructure"],
  },
  {
    icon: "🔗",
    title: "Fractional Ownership & Fintech",
    desc: "Blockchain-based title transfer, fractional ownership platforms, and rent-to-own models democratizing real estate investment.",
    tags: ["Fintech", "Blockchain"],
  },
  {
    icon: "🌱",
    title: "Sustainability & Green Tech",
    desc: "ESG compliance, carbon measurement, green materials, energy optimization, and climate-resilient design for tropical climates.",
    tags: ["ESG", "Climate"],
    highlight: true,
  },
  {
    icon: "🤖",
    title: "Construction Robotics",
    desc: "Site inspection, drywall installation, bricklaying, property data collection with AI-trained robots - 50M workers, near-zero automation.",
    tags: ["Hardware", "Robotics"],
    deeptech: true,
  },
  {
    icon: "🖨️",
    title: "3D Printing for Construction",
    desc: "Alternative building materials, automated printing systems, and modular construction methods for India's massive build scale.",
    tags: ["Materials", "Deep Tech"],
    deeptech: true,
  },
  {
    icon: "🏘️",
    title: "Community Infrastructure",
    desc: "The OS for gated communities - resident experience platforms, community wellness, civic tech, and hyper-local commerce.",
    tags: ["Community", "SaaS"],
  },
  {
    icon: "📊",
    title: "Compliance & Regulatory Tech",
    desc: "RERA, GST, and land title complexity create massive opportunities. Startups digitizing legal and compliance layers of real estate.",
    tags: ["RegTech", "Legal"],
  },
];

export default function FocusSection() {
  return (
    <section
      className={`section ${styles.focus}`}
      id="focus"
      aria-label="Focus areas"
    >
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="badge badge-cyan">Focus Areas</div>
          <h2 className={styles.title}>
            PropTech 2026:{" "}
            <span className="gradient-text">What We Back</span>
          </h2>
          <p className={styles.subtitle}>
            India has 400+ proptech startups but most innovation is concentrated
            in transactions. The next wave of value lies in these categories.
          </p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {focusAreas.map((area, i) => (
            <div
              key={area.title}
              className={`${styles.focusCard} ${area.highlight ? styles.focusCardHighlight : ""} ${area.deeptech ? styles.focusCardDeeptech : ""}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {area.deeptech && (
                <div className={styles.deepTechBadge}>Deep Tech</div>
              )}
              <div className={styles.focusIcon}>{area.icon}</div>
              <h3 className={styles.focusTitle}>{area.title}</h3>
              <p className={styles.focusDesc}>{area.desc}</p>
              <div className={styles.focusTags}>
                {area.tags.map((tag) => (
                  <span key={tag} className={styles.focusTag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Climate mandate callout */}
        <div className={styles.climateBanner}>
          <div className={styles.climateBannerLeft}>
            <span className={styles.climateEmoji}>🌍</span>
            <div>
              <h3 className={styles.climateTitle}>Climate Mandate: Every Company Must Be Net Positive</h3>
              <p className={styles.climateDesc}>
                India&apos;s real estate sector faces growing pressure from institutional investors and ESG mandates.
                A developer with a pipeline of validated green technologies holds a significant advantage attracting
                foreign capital and premium buyers.
              </p>
            </div>
          </div>
          <div className={styles.climateStats}>
            {[
              { label: "Net-Zero & Carbon-Negative Construction" },
              { label: "Embodied Carbon Measurement Platforms" },
              { label: "Water Recycling Systems" },
              { label: "Waste-to-Resource Circular Economy" },
              { label: "Passive Cooling & Bioclimatic Design" },
            ].map((item) => (
              <div key={item.label} className={styles.climateStat}>
                <span className={styles.climateStatDot} aria-hidden="true" />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
