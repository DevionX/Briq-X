import styles from "./ApplySection.module.css";

const founderBenefits = [
  { icon: "🏗️", text: "Access to the Developer's live development sites as pilot ground" },
  { icon: "🏢", text: "Dedicated co-working space within a the Developer property" },
  { icon: "💰", text: "Seed funding or investment access (equity, note, or grant)" },
  { icon: "🧠", text: "Mentorship from the Developer's planning, construction & sales leadership" },
  { icon: "🌐", text: "Investor network access and startup ecosystem connections" },
  { icon: "⚖️", text: "Legal, accounting, and HR support on a shared-services basis" },
  { icon: "🎤", text: "Demo Day open to institutional investors & strategic partners" },
  { icon: "📜", text: "Signed LOI to pilot before you even join the programme" },
];

const hubBenefits = [
  { icon: "🔭", text: "First right of refusal to deploy winning technologies portfolio-wide" },
  { icon: "📈", text: "Equity stakes in breakthrough startups at early-stage valuations" },
  { icon: "🏅", text: "Positioning as India's most innovation-forward developer" },
  { icon: "💡", text: "Pipeline of proprietary tech built specifically for its asset types" },
];

export default function ApplySection() {
  return (
    <section
      className={`section ${styles.apply}`}
      id="apply"
      aria-label="Apply to BriqX"
    >
      {/* Background glow */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="badge badge-cyan">
            <span className={styles.pulseDot} aria-hidden="true" />
            Applications Open · Cohort 1 · 2026
          </div>
          <h2 className={styles.title}>
            Ready to Build on a{" "}
            <span className="gradient-text">Live Site?</span>
          </h2>
          <p className={styles.subtitle}>
            No desk and a mentor. A real customer, a real property, and a real
            shot at enterprise adoption from day one.
          </p>
        </div>

        {/* Benefits split */}
        <div className={styles.benefitsLayout}>
          {/* For founders */}
          <div className={styles.benefitsPanel}>
            <h3 className={styles.benefitsPanelTitle}>
              <span>🚀</span> What&apos;s In It For Founders
            </h3>
            <ul className={styles.benefitsList}>
              {founderBenefits.map((b) => (
                <li key={b.text} className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>{b.icon}</span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA panel */}
          <div className={styles.ctaPanel}>
            <div className={styles.ctaPanelInner}>
              <div className={styles.ctaTag}>Apply Now</div>
              <h3 className={styles.ctaHeading}>
                Join India&apos;s First Developer-Native PropTech Incubator
              </h3>
              <p className={styles.ctaDesc}>
                8-10 startups per cohort. Rolling 6-month cycles. Two cohorts per
                year. We recruit across AI, IoT, green tech, construction robotics,
                fintech, and community infrastructure.
              </p>

              <div className={styles.ctaForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="apply-name" className={styles.formLabel}>
                    Your Name
                  </label>
                  <input
                    id="apply-name"
                    type="text"
                    className={styles.formInput}
                    placeholder="Full name"
                    aria-label="Your full name"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="apply-email" className={styles.formLabel}>
                    Email Address
                  </label>
                  <input
                    id="apply-email"
                    type="email"
                    className={styles.formInput}
                    placeholder="you@startup.com"
                    aria-label="Your email address"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="apply-startup" className={styles.formLabel}>
                    Startup / Idea
                  </label>
                  <input
                    id="apply-startup"
                    type="text"
                    className={styles.formInput}
                    placeholder="What are you building?"
                    aria-label="Your startup or idea"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="apply-track" className={styles.formLabel}>
                    Track
                  </label>
                  <select
                    id="apply-track"
                    className={styles.formSelect}
                    aria-label="Select programme track"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a track</option>
                    <option value="seed">Seed Track (Idea → MVP)</option>
                    <option value="build">Build Track (MVP → Revenue)</option>
                    <option value="scale">Scale Track (Revenue → Institutional)</option>
                    <option value="deeptech">Deep Tech Residency (18-24 months)</option>
                    <option value="gateway">India Market Entry Gateway</option>
                  </select>
                </div>
                <button
                  type="button"
                  className={`btn btn-primary ${styles.submitBtn}`}
                  id="apply-submit-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Submit Application
                </button>
                <p className={styles.formNote}>
                  Applications reviewed on a rolling basis. Response within 2 weeks.
                </p>
              </div>
            </div>
          </div>

          {/* For the Developer */}
          <div className={styles.benefitsPanel}>
            <h3 className={styles.benefitsPanelTitle}>
              <span>🏙️</span> What&apos;s In It For the Developer
            </h3>
            <ul className={styles.benefitsList}>
              {hubBenefits.map((b) => (
                <li key={b.text} className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>{b.icon}</span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>

            <div className={styles.revenueBox}>
              <div className={styles.revenueTitle}>Revenue Model</div>
              <div className={styles.revenueItems}>
                <div className={styles.revenueItem}>
                  <span className={styles.revenueDot} />
                  <span>Equity in portfolio startups (2-8% per company)</span>
                </div>
                <div className={styles.revenueItem}>
                  <span className={styles.revenueDot} />
                  <span>Programme fees from corporate deal flow access</span>
                </div>
                <div className={styles.revenueItem}>
                  <span className={styles.revenueDot} />
                  <span>Proprietary tech at preferential licensing rates</span>
                </div>
                <div className={styles.revenueItem}>
                  <span className={styles.revenueDot} />
                  <span>Brand equity as India's leading proptech incubator</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
