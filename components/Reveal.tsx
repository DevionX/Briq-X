"use client";
import React, { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface RevealProps {
  children: ReactNode;
  delay?: number;        // seconds
  distance?: number;     // px translateY
  className?: string;
  style?: CSSProperties;
  as?: React.ElementType;
}

export default function Reveal({
  children,
  delay = 0,
  distance = 28,
  className = "",
  style,
  as: Tag = "div",
}: RevealProps) {
  const { ref, inView } = useInView();

  const baseStyle: CSSProperties = {
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : `translateY(${distance}px)`,
    transition: `opacity 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}s,
                 transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}s`,
    willChange: "opacity, transform",
    ...style,
  };

  // Cast to any to allow dynamic tag
  const Component = Tag as any;

  return (
    <Component ref={ref} className={className} style={baseStyle}>
      {children}
    </Component>
  );
}
