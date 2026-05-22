"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface AnimCounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number; // ms
  decimals?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function AnimCounter({
  end,
  prefix = "",
  suffix = "",
  duration = 1800,
  decimals = 0,
  className = "",
  style,
}: AnimCounterProps) {
  const { ref, inView } = useInView();
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * end).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration, decimals]);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.round(count)}{suffix}
    </span>
  );
}
