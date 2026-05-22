import styles from "./AboutSection.module.css";

const differentiators = [
  {
    icon: "🏗️",
    title: "A Real Customer, Day One",
    desc: "Startups receive a signed letter of intent to pilot their product on a live the Developer project before they even join the programme.",
  },
  {
    icon: "🧪",
    title: "Live Laboratory",
    desc: "the Developer's active real estate portfolio serves as the live testbed - residential and commercial developments create proof points no other accelerator can offer.",
  },
  {
    icon: "💸",
    title: "12-18 Month Head Start",
    desc: "The commercial starting line is moved forward dramatically compared to any other programme. Real revenue, not pitch coaching.",
  },
  {
    icon: "🌿",
    title: "Climate Mandate",
    desc: "Net-positive outcomes are a baseline requirement. Every portfolio company has a climate story aligned with ESG mandates and institutional capital.",
  },
];

export default function AboutSection() {
  return (
    <section className={`section ${styles.about}`} id="about" aria-label="About BriqX">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="badge badge-cyan">The Concept</div>
          <h2 className={styles.title}>
            Founders Need More Than{" "}
            <span className="gradient-text">Capital</span>
          </h2>
          <p className={styles.subtitle}>
            Most incubators give startups a desk and a mentor. BriqX gives
            them something far more valuable: a real customer, a real site, and
            a real revenue path from day one.
          </p>
        </div>

        {/* Two-column layout */}
        <div className={styles.layout}>
          {/* Left - The Gap */}
          <div className={styles.gapCard}>
            <div className={styles.gapHeader}>
              <span className="badge badge-gold">The Gap</span>
              <h3 className={styles.gapTitle}>Where the Ecosystem Falls Short</h3>
            </div>
            <div className={styles.gapItems}>
              {[
                {
                  issue: "No dedicated incubation infrastructure backed by an active developer",
                  icon: "❌",
                },
                {
                  issue: "No live testbed to pilot and validate real estate technologies at scale",
                  icon: "❌",
                },
                {
                  issue: "Investors expect enterprise readiness and measurable ROI at seed stage",
                  icon: "❌",
                },
                {
                  issue: "Limited access to industry networks, sales channels, and domain expertise",
                  icon: "❌",
                },
              ].map((item) => (
                <div key={item.issue} className={styles.gapItem}>
                  <span className={styles.gapIcon}>{item.icon}</span>
                  <p>{item.issue}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Differentiators */}
          <div className={styles.diffGrid}>
            {differentiators.map((d) => (
              <div key={d.title} className={`card ${styles.diffCard}`}>
                <div className={styles.diffIcon}>{d.icon}</div>
                <h4 className={styles.diffTitle}>{d.title}</h4>
                <p className={styles.diffDesc}>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
