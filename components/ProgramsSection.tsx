import styles from "./ProgramsSection.module.css";

const tracks = [
  {
    id: "seed",
    tag: "Track 01",
    name: "Seed Track",
    stage: "Idea → MVP",
    duration: "6 months",
    support: [
      "Mentorship from the Developer leadership",
      "Co-working space in flagship development",
      "Access to live the Developer pilot sites",
      "Legal, accounting & HR shared services",
    ],
    color: "cyan",
  },
  {
    id: "build",
    tag: "Track 02",
    name: "Build Track",
    stage: "MVP → First Revenue",
    duration: "6 months",
    support: [
      "Seed funding or investment access",
      "BD support & the Developer site deployment",
      "Investor network introductions",
      "Demo Day with 20+ institutional investors",
    ],
    color: "electric",
    featured: true,
  },
  {
    id: "scale",
    tag: "Track 03",
    name: "Scale Track",
    stage: "Revenue → Institutional",
    duration: "6 months",
    support: [
      "Follow-on capital facilitation",
      "Series A introductions",
      "National rollout support",
      "Recognized as India's leading proptech incubator",
    ],
    color: "gold",
  },
  {
    id: "deeptech",
    tag: "Track 04",
    name: "Deep Tech Residency",
    stage: "18-24 Month Programme",
    duration: "18-24 months",
    support: [
      "Hardware, robotics & materials science",
      "Lab access & domain partnerships",
      "Longer runway for complex innovation",
      "Construction Robotics & 3D Printing",
    ],
    color: "cyan",
    special: true,
  },
];

const gatewayItems = [
  "90-day market entry track for global proptech companies",
  "First Indian reference client - the Developer - from day one",
  "Legal, compliance & channel partnership support",
  "Generates immediate revenue for the incubator",
];

export default function ProgramsSection() {
  return (
    <section
      className={`section ${styles.programs}`}
      id="programs"
      aria-label="Program tracks"
    >
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="badge badge-cyan">Program Structure</div>
          <h2 className={styles.title}>
            Built for Every Stage of{" "}
            <span className="gradient-text">Your Journey</span>
          </h2>
          <p className={styles.subtitle}>
            Rolling 6-month cohorts of 8-10 startups, two cohorts per year.
            Each track provides targeted support matched to your stage.
          </p>
        </div>

        {/* Tracks */}
        <div className={styles.tracksGrid}>
          {tracks.map((track) => (
            <div
              key={track.id}
              className={`${styles.trackCard} ${track.featured ? styles.trackFeatured : ""} ${track.special ? styles.trackSpecial : ""}`}
            >
              {track.featured && (
                <div className={styles.featuredBadge}>Most Popular</div>
              )}
              <div className={styles.trackTag}>{track.tag}</div>
              <h3 className={styles.trackName}>{track.name}</h3>
              <div className={styles.trackMeta}>
                <span className={`badge ${track.color === "gold" ? "badge-gold" : "badge-cyan"}`}>
                  {track.stage}
                </span>
                <span className={styles.trackDuration}>{track.duration}</span>
              </div>
              <ul className={styles.trackSupport}>
                {track.support.map((item) => (
                  <li key={item} className={styles.trackSupportItem}>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className={styles.checkIcon}
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* India Market Entry Gateway */}
        <div className={styles.gateway}>
          <div className={styles.gatewayLabel}>
            <div className="badge badge-gold">Gateway Programme</div>
          </div>
          <div className={styles.gatewayContent}>
            <div className={styles.gatewayLeft}>
              <h3 className={styles.gatewayTitle}>
                Global PropTech Comes to India Through Us
              </h3>
              <p className={styles.gatewayDesc}>
                A paid 90-day market entry track for international proptech
                companies from Southeast Asia, the Middle East, Europe, and the
                US who want to validate their product in India.
              </p>
            </div>
            <div className={styles.gatewayRight}>
              {gatewayItems.map((item) => (
                <div key={item} className={styles.gatewayItem}>
                  <span className={styles.gatewayBullet} aria-hidden="true">→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
