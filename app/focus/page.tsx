import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import { IconBrain, IconWifi, IconDollar, IconLeaf, IconRobot, IconPrinter, IconUsers, IconShield, IconArrow, IconCheck, IconLightning } from "@/components/Icons";
import styles from "./focus.module.css";

export const metadata: Metadata = {
  title: "Focus Areas",
  description: "8 PropTech verticals BriqX actively recruits - AI, IoT, fintech, green tech, robotics, community, and more.",
};

const areas = [
  {
    Icon: IconBrain, num: "01",
    title: "Agentic AI for Real Estate",
    tag: "AI / Operations",
    desc: "Portfolio monitoring, predictive maintenance, occupancy optimization, and tenant communication - all automated by AI agents running against real-time building data.",
    why: "Indian real estate operators are drowning in manual data. AI agents that can ingest sensor feeds, maintenance logs, and market data represent a greenfield opportunity.",
    examples: ["Predictive HVAC maintenance", "Dynamic pricing engines", "Portfolio risk monitoring"],
  },
  {
    Icon: IconWifi, num: "02",
    title: "Smart Buildings & IoT",
    tag: "IoT / Infrastructure",
    desc: "Connected buildings that manage energy, access, security, and tenant experience without human intervention. BMS 2.0 - built for India's new construction pipeline.",
    why: "India is adding 300M sq ft of commercial space annually. Building it smart from the ground up is far cheaper than retrofitting. BriqX founders access live sites for integration.",
    examples: ["Connected BMS platforms", "Access control + visitor management", "Energy metering & ESG reporting"],
  },
  {
    Icon: IconDollar, num: "03",
    title: "Fractional Ownership & PropFintech",
    tag: "Fintech / Blockchain",
    desc: "Platforms enabling fractional real estate investment, blockchain-based title transfer, digital REITs, and rent-to-own models that expand access beyond HNI investors.",
    why: "India has 200M+ aspirational real estate investors blocked by ticket size. Regulatory clarity from SEBI and RERA is creating a window for innovative ownership models.",
    examples: ["Fractional investment platforms", "Tokenized title registries", "Rental yield securitization"],
  },
  {
    Icon: IconLeaf, num: "04",
    title: "Sustainability & Green Tech",
    tag: "ESG / Climate",
    desc: "Carbon measurement, green materials, passive cooling, waste management, and ESG compliance platforms for India's rapidly growing tropical construction market.",
    why: "Institutional capital (especially sovereign wealth and pension funds) now mandates ESG benchmarks. Developers without verifiable green credentials are losing deals. This is urgent.",
    examples: ["Embodied carbon tracking", "Renewable energy integration", "Green materials sourcing"],
  },
  {
    Icon: IconRobot, num: "05",
    title: "Construction Robotics & Automation",
    tag: "Hardware / Robotics",
    desc: "Site inspection drones, autonomous bricklaying, surveying robots, and safety monitoring systems. India's construction workforce of 50M workers is near-zero automated.",
    why: "India builds more than any country except China. A 1% productivity improvement across India's construction sector represents billions in annual value. First movers win.",
    examples: ["Autonomous site surveying", "Safety monitoring AI", "Bricklaying & finishing robots"],
  },
  {
    Icon: IconPrinter, num: "06",
    title: "3D Printing for Construction",
    tag: "Materials / Deep Tech",
    desc: "Additive manufacturing applied to building materials, structural components, and modular housing - reducing construction timelines and embodied carbon simultaneously.",
    why: "India's affordable housing shortage is 11.2M units. 3D-printed construction can cut build time by 60% and materials cost by 40%. The government wants a solution.",
    examples: ["Structural component printing", "On-site additive manufacturing", "Recycled material feedstocks"],
  },
  {
    Icon: IconUsers, num: "07",
    title: "Community Infrastructure & OS",
    tag: "Community / SaaS",
    desc: "Resident experience platforms, civic tech layers, hyper-local commerce, community governance tools, and neighbour discovery for India's new generation of gated communities.",
    why: "India has 14,000+ gated communities housing 40M+ people. Each is essentially a small city with zero digital infrastructure for management, commerce, or civic participation.",
    examples: ["Society management SaaS", "Resident experience apps", "Hyper-local commerce layers"],
  },
  {
    Icon: IconShield, num: "08",
    title: "Compliance & RegTech",
    tag: "RegTech / Legal",
    desc: "Platforms digitizing RERA compliance, GST on real estate transactions, land title verification, due diligence automation, and property law workflows.",
    why: "India's property legal infrastructure is fragmented across 28 states with different land records systems. Founders who create interoperability layers are solving an acute pain with locked-in revenue.",
    examples: ["RERA compliance dashboards", "Automated title search", "GST reconciliation platforms"],
  },
];

const marqueeItems = areas.map((a) => a.title);

const climateItems = [
  { title: "Net-Zero Construction",      desc: "Building designs that generate as much energy as they consume over their operational lifetime." },
  { title: "Embodied Carbon Measurement",desc: "Quantifying and reducing the carbon locked into building materials from production to installation." },
  { title: "Water Recycling Systems",    desc: "Greywater recycling, rainwater harvesting, and closed-loop water management for tropical climates." },
  { title: "Circular Materials",         desc: "Waste-to-resource platforms that turn construction debris into usable building materials." },
  { title: "Bioclimatic Design Tools",   desc: "Passive cooling, natural ventilation, and building orientation optimization for hot-humid environments." },
];

export default function FocusPage() {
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
              <span className="code-tag">INCUBATOR // TARGET_SECTORS</span>
            </Reveal>
            <Reveal delay={0.08}>
              <div className={styles.heroHeadline}>
                <span className={styles.heroNum}>08</span>
                <h1 className={`${styles.heroTitle} display-lg`}>
                  PropTech Verticals We <span className="text-gradient-accent">Actively Recruit.</span>
                </h1>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={styles.heroSub}>
                India has 400+ proptech startups but most innovation is concentrated in discovery and
                transactions. The next wave of value - AI operations, robotics, climate, fintech, and
                community infrastructure - is almost entirely open territory.
              </p>
            </Reveal>
          </div>
          
          <div className="tech-guide-h" style={{ bottom: "0" }} />
        </div>
        <div className={styles.heroMarquee}>
          <Marquee items={marqueeItems} speed={35}/>
        </div>
      </section>

      {/* ═══════════════════════════════════
          8 AREAS BENTO GRID
      ═══════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div className={styles.areasGrid}>
            {areas.map(({ Icon, ...area }, i) => {
              // Creating a bento grid pattern
              const bentoClass = i === 0 || i === 4 ? styles.bentoLarge :
                                 i === 2 || i === 5 ? styles.bentoTall :
                                 styles.bentoSmall;
                                 
              return (
                <Reveal key={area.num} delay={(i % 3) * 0.08} className={bentoClass}>
                  <div className={`card card-accent ${styles.areaCard}`} style={{ background: "#FFFFFF" }}>
                    <div className="crosshair cross-tl" />
                    <div className="crosshair cross-tr" />
                    <div className="crosshair cross-bl" />
                    <div className="crosshair cross-br" />

                    <div className={styles.areaTop}>
                      <div className={styles.areaIcon}>
                        <Icon size={24}/>
                      </div>
                      <div className={styles.areaTopRight}>
                        <span className={styles.areaNum}>{area.num}</span>
                        <span className={styles.areaTag}>{area.tag}</span>
                      </div>
                    </div>
                    <h2 className={styles.areaTitle}>{area.title}</h2>
                    <p className={styles.areaDesc}>{area.desc}</p>
                    <div className={styles.areaWhy}>
                      <span className={styles.areaWhyLabel}>Why now</span>
                      <p className={styles.areaWhyText}>{area.why}</p>
                    </div>
                    <div className={styles.areaExamples}>
                      {area.examples.map((e) => (
                        <span key={e} className={styles.areaExample}>{e}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          DEEP TECH
      ═══════════════════════════════════ */}
      <section className={`section section-alt`}>
        <div className="container">
          <div className={styles.deepTech}>
            
            <Reveal className={styles.deepTechLeft}>
              <span className="section-eyebrow">Deep Tech Residency</span>
              <h2 className="section-title">For Founders Building What Doesn&apos;t Exist Yet</h2>
              <p className={styles.deepTechDesc}>
                Hardware, materials science, robotics, and climate technology require a longer runway,
                real physical environments, and domain partnerships that go beyond typical mentor
                networks. The Deep Tech Residency is 18-24 months - not 6.
              </p>
              <ul className="check-list" style={{ marginTop: "var(--s-4)" }}>
                {[
                  "Construction Robotics Hub embedded inside a live the Developer site",
                  "Materials Innovation Lab for 3D printing and alternative materials",
                  "18-24 month runway with rolling milestone reviews",
                  "Hardware-capable space with power, networking, and safety infrastructure",
                  "Direct collaboration with the Developer's construction and engineering teams",
                ].map((item) => (
                  <li key={item} className="check-item">
                    <span className="check-icon" style={{ color: "var(--accent)" }}><IconCheck size={14}/></span>
                    <span style={{ fontSize: "0.9rem", color: "var(--tx-2)", fontWeight: "500" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/programs" className="btn btn-primary" style={{ marginTop: "var(--s-4)", alignSelf: "flex-start" }}>
                Explore Deep Tech Track <IconArrow size={14}/>
              </Link>
            </Reveal>

            <div className={styles.deepTechRight}>
              {["Construction Robotics & Automation", "3D Printing for Construction", "AI Infrastructure for Real Estate", "Climate & Materials Science", "Hardware IoT Platforms"].map((a, i) => (
                <Reveal key={a} delay={i * 0.08}>
                  <div className={`card card-accent ${styles.deepArea}`} style={{ background: "#FFFFFF", padding: "var(--s-4)" }}>
                    <div className="crosshair cross-tl" />
                    <div className="crosshair cross-tr" />
                    <div className="crosshair cross-bl" />
                    <div className="crosshair cross-br" />
                    
                    <div style={{ color: "var(--accent)", display: "flex", alignItems: "center" }}>
                      <IconLightning size={18}/>
                    </div>
                    <span className={styles.deepAreaName}>{a}</span>
                  </div>
                </Reveal>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          CLIMATE MANDATE
      ═══════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={styles.climateHeader}>
              <div style={{ color: "var(--accent)", display: "flex", padding: "var(--s-3)", border: "1px solid var(--border)", background: "var(--bg-subtle)" }}>
                <IconLeaf size={28}/>
              </div>
              <div>
                <span className="section-eyebrow">Climate Mandate</span>
                <h2 className="section-title">Every Company Must Be Net-Positive. No Exceptions.</h2>
                <p className={styles.climateSub}>
                  India&apos;s real estate sector faces accelerating ESG pressure from international capital.
                  Developers without verified green technology in their portfolio are losing bids for
                  premium land and institutional debt. BriqX makes that a selection criterion, not an aspiration.
                </p>
              </div>
            </div>
          </Reveal>
          
          <div className={styles.climateGrid}>
            {climateItems.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className={`card card-accent ${styles.climateCard}`} style={{ background: "#FFFFFF", padding: "var(--s-5)" }}>
                  <div className="crosshair cross-tl" />
                  <div className="crosshair cross-tr" />
                  <div className="crosshair cross-bl" />
                  <div className="crosshair cross-br" />

                  <h3 className={styles.climateTitle} style={{ borderBottom: "1px solid var(--border)", paddingBottom: "var(--s-2)", color: "var(--accent)" }}>{c.title}</h3>
                  <p className={styles.climateDesc}>{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
