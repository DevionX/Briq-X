"use client";

import React, { useRef, useState, ReactNode } from "react";
import styles from "./MouseGlowCard.module.css";

interface MouseGlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function MouseGlowCard({ 
  children, 
  className = "",
  glowColor = "rgba(255, 255, 255, 0.4)" 
}: MouseGlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  return (
    <div
      ref={cardRef}
      className={`card ${styles.glowCard} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={styles.glow} 
        style={{
          background: `radial-gradient(circle 400px at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent 80%)`,
          opacity: isHovered ? 1 : 0
        }}
      />
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}
