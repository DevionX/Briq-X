import styles from "./Marquee.module.css";

interface MarqueeProps {
  items: string[];
  speed?: number; // seconds for one cycle
  separator?: string;
}

export default function Marquee({ items, speed = 28, separator = "·" }: MarqueeProps) {
  // Duplicate items to create seamless loop
  const repeated = [...items, ...items, ...items];

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.track} style={{ animationDuration: `${speed}s` }}>
        {repeated.map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
            <span className={styles.sep}>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
