import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconFlag, IconBuilding, IconArrow, IconTarget, IconCalendar } from "@/components/Icons";
import RoadmapClient from "./RoadmapClient";
import styles from "./roadmap.module.css";

export const metadata: Metadata = {
  title: "Roadmap // BriqX",
  description: "BriqX phased 5-year roadmap - from launch to becoming India's leading proptech brand.",
};

const partnerRoles = [
  { Icon: IconBuilding, partner: "the Developer",            role: "Live site access, client LOIs, brand credibility, and site-level data for AI and IoT pilots." },
  { Icon: IconFlag,     partner: "Academic Institutions",role: "IIT Bombay, VJTI, CEPT - research pipeline, faculty mentors, and student founding teams." },
  { Icon: IconTarget,   partner: "Venture Capital",    role: "Blume, Elevation, Prime - selection jury, mentors, and investor network for Demo Days." },
  { Icon: IconCalendar, partner: "Global Accelerators", role: "MetaProp (NYC), Pi Labs (London) - cross-referral agreements and global scout partnerships." },
];

export default function RoadmapPage() {
  return (
    <>
      {/* ═══════════════════════════════════
          HERO
      ═══════════════════════════════════ */}
      <section className={styles.hero}>
        <div className="tech-grid" aria-hidden="true" />
        <div className="container">
          <div className="tech-guide-h" style={{ top: "0" }} />
          
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-3)", zIndex: 1, position: "relative" }}>
            <Reveal>
              <span className="code-tag">INCUBATION_CHRONOLOGY // 5_YEAR_ROADMAP</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className={`${styles.heroTitle} display-lg`}>
                Phased Scaling.<br />High-Precision <span className="text-gradient-accent">Milestone Gates.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={styles.heroSubText}>
                We do not believe in broad, loose timelines. BriqX operates on audited structural checkpoints. 
                Each phase requires meeting strict capital efficiency, legal regulatory compliance, and pilot ROI benchmarks before releasing further capital.
              </p>
            </Reveal>
          </div>
          
          <div className="tech-guide-h" style={{ bottom: "0" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════
          INTERACTIVE BLUEPRINT ROADMAP
      ═══════════════════════════════════ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <RoadmapClient />
        </div>
      </section>

      {/* ═══════════════════════════════════
          PARTNER ECOSYSTEM
      ═══════════════════════════════════ */}
      <section className={`section section-alt`}>
        <div className="container">
          <Reveal>
            <div className="section-header centered">
              <span className="code-tag">INTEGRATIONS // PLATFORM_PARTNERS</span>
              <h2 className="section-title" style={{ marginTop: "var(--s-3)" }}>Incubation Partner Ecosystem</h2>
              <p className="section-subtitle">
                BriqX embeds institutional partners directly within our tracks. We do not operate as brokers; we align stakeholders to guarantee startup success.
              </p>
            </div>
          </Reveal>
          
          <div className="grid-2" style={{ marginTop: "var(--s-6)" }}>
            {partnerRoles.map(({ Icon, ...p }) => (
              <Reveal key={p.partner}>
                <div className={`card ${styles.partnerCard}`}>
                  <div className="crosshair cross-tl" />
                  <div className="crosshair cross-tr" />
                  <div className="crosshair cross-bl" />
                  <div className="crosshair cross-br" />
                  
                  <div className="icon-wrap" style={{ color: "var(--icon-color)" }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className={styles.partnerName}>{p.partner}</h3>
                    <p className={styles.partnerRoleText}>{p.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={styles.finalCta}>
              <div className="crosshair cross-tl" />
              <div className="crosshair cross-tr" />
              <div className="crosshair cross-bl" />
              <div className="crosshair cross-br" />
              
              <div className="icon-wrap" style={{ color: "var(--icon-color)", width: 52, height: 52 }}>
                <IconFlag size={24} />
              </div>
              <h2 className={styles.finalTitle}>Cohort 1 Applications Are Open</h2>
              <p className={styles.finalDesc}>
                If your product belongs in the built environment, now is the time
                to join India&apos;s first developer-native incubator.
              </p>
              <div className={styles.finalActions}>
                <Link href="/programs" className="btn btn-primary" id="roadmap-apply">
                  Apply for Cohort 1 <IconArrow size={14} />
                </Link>
                <Link href="/focus" className="btn btn-secondary" id="roadmap-focus">
                  See Focus Areas
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
