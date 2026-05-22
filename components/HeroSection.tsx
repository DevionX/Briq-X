import Image from "next/image";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="hero" aria-label="Hero section">
      {/* Background */}
      <div className={styles.heroBg} aria-hidden="true">
        <Image
          src="/hero-bg.png"
          alt="Mumbai skyline with proptech overlay"
          fill
          priority
          quality={90}
          className={styles.heroBgImg}
          sizes="100vw"
        />
        <div className={styles.heroBgOverlay} />
        <div className={styles.heroBgGradient} />
      </div>

      {/* Animated grid lines */}
      <div className={styles.gridLines} aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={styles.gridLine} style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>

      {/* Scanline effect */}
      <div className={styles.scanline} aria-hidden="true" />

      {/* Content */}
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroInner}>
          {/* Eyebrow */}
          <div className={`badge badge-cyan animate-fade-up ${styles.eyebrow}`}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            India&apos;s First Developer-Native PropTech Incubator
          </div>

          {/* Headline */}
          <h1 className={`${styles.headline} animate-fade-up delay-100`}>
            <span className={styles.headlineLine1}>Where India&apos;s</span>
            <span className={`${styles.headlineLine2} gradient-text`}>
              PropTech Future
            </span>
            <span className={styles.headlineLine3}>Is Built</span>
          </h1>

          {/* Sub-headline */}
          <p className={`${styles.subheadline} animate-fade-up delay-200`}>
            BriqX gives founders a real customer, a real site, and a real
            revenue path - from day one. Backed by the Developer&apos;s live portfolio
            of residential and commercial developments.
          </p>

          {/* CTA buttons */}
          <div className={`${styles.ctaGroup} animate-fade-up delay-300`}>
            <a
              href="#apply"
              className="btn btn-primary"
              id="hero-apply-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Apply for Cohort 1
            </a>
            <a href="#about" className="btn btn-secondary" id="hero-learn-btn">
              Learn More
            </a>
          </div>

          {/* Quick stats */}
          <div className={`${styles.quickStats} animate-fade-up delay-400`}>
            {[
              { value: "$40.9Bn", label: "Global PropTech Market" },
              { value: "8-10", label: "Startups per Cohort" },
              { value: "₹100Bn", label: "India Market by 2030" },
            ].map((stat) => (
              <div key={stat.label} className={styles.quickStat}>
                <span className={styles.quickStatValue}>{stat.value}</span>
                <span className={styles.quickStatLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating badge */}
        <div className={`${styles.floatingBadge} animate-float`} aria-hidden="true">
          <div className={styles.floatingBadgeInner}>
            <span className={styles.floatingBadgeIcon}>🏗️</span>
            <div>
              <div className={styles.floatingBadgeTitle}>Cohort 1 Open</div>
              <div className={styles.floatingBadgeSubtitle}>Applications 2026</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-label="Scroll down">
        <span className={styles.scrollLabel}>Scroll</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollDot} />
        </div>
      </div>
    </section>
  );
}
