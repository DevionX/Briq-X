"use client";

import React, { useState } from "react";

// Helper type for general component sizing
interface GraphicProps {
  className?: string;
  isHovered?: boolean;
}

/* ──────────────────────────────────────────────────────────
   1. FLOORPLAN LAB (PropTech Real-Estate Wireframe)
   ────────────────────────────────────────────────────────── */
export function FloorplanLab({ isHovered = false }: GraphicProps) {
  return (
    <div className="w-full relative overflow-hidden bg-white border border-gray-100 rounded-lg p-4 select-none" style={{ height: "200px" }}>
      <svg className="w-full h-full" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Subtle engineering grid */}
        <g stroke="rgba(15, 23, 42, 0.04)" strokeWidth="0.5">
          <path d="M0 30 h320 M0 60 h320 M0 90 h320 M0 120 h320 M0 150 h320" />
          <path d="M40 0 v180 M80 0 v180 M120 0 v180 M160 0 v180 M200 0 v180 M240 0 v180 M280 0 v180" />
        </g>

        {/* Technical crosshairs at corners */}
        <path d="M10 10 h10 M10 10 v10 M310 10 h-10 M310 10 v10 M10 170 h10 M10 170 v-10 M310 170 h-10 M310 170 v-10" stroke="rgba(15, 23, 42, 0.15)" strokeWidth="0.75" />

        {/* Floorplan walls (Cobalt and Slate lines) */}
        <g stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
          {/* External walls */}
          <rect x="30" y="25" width="260" height="130" rx="3" strokeWidth="2" stroke="rgba(15, 23, 42, 0.9)" />
          {/* Internal walls */}
          <path d="M120 25 v70 M120 125 v30 M120 95 h60 M180 95 v60 M220 25 v70 M220 95 h70" />
        </g>

        {/* Structural Door swings */}
        <g stroke="#0047FF" strokeWidth="1" strokeDasharray="2 2" fill="none">
          {/* Room 1 door */}
          <path d="M120 110 a15 15 0 0 1 15 15" />
          <line x1="120" y1="125" x2="135" y2="125" />
          {/* Room 2 door */}
          <path d="M220 80 a15 15 0 0 1 -15 15" />
          <line x1="205" y1="95" x2="220" y2="95" />
        </g>

        {/* Interactive occupancy scanner sweeping around */}
        <circle cx="160" cy="90" r="4" fill="#0047FF" />
        <circle cx="160" cy="90" r="1" fill="#0047FF" className="anim-sonar" />
        
        {/* Sweep cone overlay */}
        <path 
          d="M160 90 L110 35 A75 75 0 0 1 210 35 Z" 
          fill="rgba(0, 71, 255, 0.04)" 
          className="anim-radar" 
          style={{ transformOrigin: "160px 90px" }}
        />

        {/* Sensor Node Pulses */}
        <g>
          {/* Node 1 */}
          <circle cx="75" cy="55" r="3" fill="#0047FF" />
          <circle cx="75" cy="55" r="7" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" />
          {/* Node 2 */}
          <circle cx="260" cy="120" r="3" fill="#0047FF" />
          <circle cx="260" cy="120" r="7" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" style={{ animationDelay: "0.7s" }} />
          {/* Node 3 */}
          <circle cx="150" cy="140" r="3" fill={isHovered ? "#0047FF" : "#94A3B8"} style={{ transition: "fill 0.3s" }} />
          {isHovered && <circle cx="150" cy="140" r="7" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" />}
        </g>

        {/* Monospaced Blueprint Diagnostics */}
        <text x="36" y="42" fill="rgba(15, 23, 42, 0.4)" fontSize="6" fontFamily="monospace" letterSpacing="0.05em">ZONE_01 // SECURE</text>
        <text x="126" y="42" fill="rgba(15, 23, 42, 0.4)" fontSize="6" fontFamily="monospace" letterSpacing="0.05em">SYS_OK</text>
        <text x="226" y="42" fill="rgba(15, 23, 42, 0.4)" fontSize="6" fontFamily="monospace" letterSpacing="0.05em">TEMP // 21.4C</text>
        {isHovered && (
          <text x="36" y="148" fill="#0047FF" fontSize="7" fontFamily="monospace" fontWeight="bold" className="anim-blink">
            [LIVE_DATA_STREAMING...]
          </text>
        )}
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   2. LOI CONTRACT (Signature & Stamp Validation)
   ────────────────────────────────────────────────────────── */
export function LoiContract({ isHovered = false }: GraphicProps) {
  return (
    <div className="w-full relative overflow-hidden bg-white border border-gray-100 rounded-lg p-4 select-none" style={{ height: "200px" }}>
      <svg className="w-full h-full" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outline sheet */}
        <rect x="40" y="15" width="240" height="150" rx="4" fill="#FFFFFF" stroke="rgba(15, 23, 42, 0.08)" strokeWidth="1" />
        
        {/* Subtle blueprint design header */}
        <line x1="40" y1="36" x2="280" y2="36" stroke="rgba(15, 23, 42, 0.06)" />
        <rect x="50" y="24" width="60" height="6" rx="1" fill="#0F172A" opacity="0.8" />
        <rect x="235" y="24" width="35" height="6" rx="1" fill="#0047FF" opacity="0.8" />

        {/* Contract Text skeleton */}
        <g fill="rgba(15, 23, 42, 0.1)" rx="1">
          <rect x="50" y="52" width="220" height="4" />
          <rect x="50" y="64" width="220" height="4" />
          <rect x="50" y="76" width="180" height="4" />
          <rect x="50" y="88" width="220" height="4" />
          <rect x="50" y="100" width="140" height="4" />
        </g>

        {/* Signature lines */}
        <line x1="50" y1="138" x2="130" y2="138" stroke="rgba(15, 23, 42, 0.3)" strokeWidth="1" />
        <line x1="190" y1="138" x2="270" y2="138" stroke="rgba(15, 23, 42, 0.3)" strokeWidth="1" />
        
        <text x="50" y="148" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace">PARTNER // the Developer</text>
        <text x="190" y="148" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace">FOUNDER // PILOT_SECURED</text>

        {/* Cursive animated signature (the Developer Representative) */}
        <path 
          d="M 55 132 C 60 120, 65 136, 70 128 C 75 120, 80 135, 90 128 C 100 122, 105 134, 125 129" 
          fill="none" 
          stroke="#0F172A" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          className="anim-draw"
        />

        {/* Cursive animated signature (Founder) */}
        {isHovered ? (
          <path 
            d="M 195 132 C 200 122, 208 136, 214 126 C 220 118, 228 136, 238 128 C 248 120, 258 132, 268 128" 
            fill="none" 
            stroke="#0047FF" 
            strokeWidth="1.5" 
            strokeLinecap="round"
            className="anim-draw"
          />
        ) : (
          <text x="195" y="132" fill="rgba(0, 71, 255, 0.25)" fontSize="7" fontFamily="sans-serif" fontStyle="italic">[Sign on Hover]</text>
        )}

        {/* Validated stamp */}
        <g transform="translate(138, 55)" opacity={isHovered ? 1 : 0.6} style={{ transition: "opacity 0.3s" }}>
          <circle cx="20" cy="20" r="16" fill="rgba(0, 71, 255, 0.03)" stroke="#0047FF" strokeWidth="1" strokeDasharray="2 2" className="anim-sonar" />
          <circle cx="20" cy="20" r="13" fill="none" stroke="#0047FF" strokeWidth="0.75" />
          <text x="20" y="23" fill="#0047FF" fontSize="5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">VALIDATED</text>
        </g>
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   3. CLIMATE GAUGE (Ecosystem Metric Wheel)
   ────────────────────────────────────────────────────────── */
export function ClimateGauge({ isHovered = false }: GraphicProps) {
  return (
    <div className="w-full relative overflow-hidden bg-white border border-gray-100 rounded-lg p-4 select-none" style={{ height: "200px" }}>
      <svg className="w-full h-full" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Dial Background circle */}
        <circle cx="160" cy="90" r="54" stroke="rgba(15, 23, 42, 0.04)" strokeWidth="8" />
        
        {/* Progress Arc */}
        <circle 
          cx="160" 
          cy="90" 
          r="54" 
          stroke="#0047FF" 
          strokeWidth="8" 
          strokeDasharray="339.29" 
          strokeDashoffset={isHovered ? "68" : "135"} 
          strokeLinecap="round"
          style={{ 
            transition: "stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)", 
            transform: "rotate(-90deg)", 
            transformOrigin: "160px 90px" 
          }} 
        />

        {/* Technical degree ticks around gauge */}
        <g stroke="rgba(15, 23, 42, 0.15)" strokeWidth="0.75" opacity="0.6">
          <line x1="160" y1="26" x2="160" y2="31" />
          <line x1="160" y1="149" x2="160" y2="154" />
          <line x1="96" y1="90" x2="101" y2="90" />
          <line x1="219" y1="90" x2="224" y2="90" />
        </g>

        {/* Leaf outline skeleton in the center, rotating on hover */}
        <g 
          className={isHovered ? "anim-radar" : ""} 
          style={{ transformOrigin: "160px 90px", animationDuration: "16s" }}
        >
          <path 
            d="M160 62 C169 73, 178 82, 178 95 C178 108, 169 118, 160 118 C151 118, 142 108, 142 95 C142 82, 151 73, 160 62 Z" 
            stroke="#0F172A" 
            strokeWidth="1.25" 
            fill="none" 
            opacity="0.8"
          />
          {/* Veins of structural leaf */}
          <path d="M160 62 v56 M160 80 l10 -6 M160 88 l-10 -6 M160 96 l12 -4 M160 104 l-12 -4" stroke="#0F172A" strokeWidth="0.75" opacity="0.6" />
        </g>

        {/* Upward floating carbon offset bubbles/particles */}
        <g opacity="0.6">
          <circle cx="115" cy={isHovered ? "50" : "75"} r="1.5" fill="#0047FF" style={{ transition: "cy 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }} />
          <circle cx="205" cy={isHovered ? "45" : "80"} r="2" fill="#0047FF" style={{ transition: "cy 1.8s cubic-bezier(0.16, 1, 0.3, 1)" }} />
          <circle cx="160" cy={isHovered ? "35" : "55"} r="1.2" fill="#0047FF" style={{ transition: "cy 1.2s cubic-bezier(0.16, 1, 0.3, 1)" }} />
        </g>

        {/* Digital numbers inside the wheel */}
        <text x="160" y="87" fill="#0F172A" fontSize="13" fontFamily="var(--font-display)" fontWeight="800" textAnchor="middle">
          {isHovered ? "80%" : "60%"}
        </text>
        <text x="160" y="97" fill="rgba(15, 23, 42, 0.45)" fontSize="5.5" fontFamily="monospace" textAnchor="middle">ESG_METRIC</text>

        {/* Net-zero carbon offsets ticker */}
        <text x="20" y="165" fill="rgba(15, 23, 42, 0.3)" fontSize="6" fontFamily="monospace">STATUS // CLIMATE_COMPLIANT</text>
        <text x="300" y="165" fill="#0047FF" fontSize="6" fontFamily="monospace" textAnchor="end">NET_ZERO_PASS</text>
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   4. YIELD CHART (Compound Interest & Returns)
   ────────────────────────────────────────────────────────── */
export function YieldChart({ isHovered = false }: GraphicProps) {
  return (
    <div className="w-full relative overflow-hidden bg-white border border-gray-100 rounded-lg p-4 select-none" style={{ height: "200px" }}>
      <svg className="w-full h-full" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Grid lines */}
        <g stroke="rgba(15, 23, 42, 0.03)" strokeWidth="0.5">
          <line x1="40" y1="30" x2="280" y2="30" />
          <line x1="40" y1="60" x2="280" y2="60" />
          <line x1="40" y1="90" x2="280" y2="90" />
          <line x1="40" y1="120" x2="280" y2="120" />
          <line x1="40" y1="150" x2="280" y2="150" />
          <line x1="40" y1="150" x2="40" y2="30" />
          <line x1="100" y1="150" x2="100" y2="30" />
          <line x1="160" y1="150" x2="160" y2="30" />
          <line x1="220" y1="150" x2="220" y2="30" />
          <line x1="280" y1="150" x2="280" y2="30" />
        </g>

        {/* Axes */}
        <line x1="40" y1="150" x2="285" y2="150" stroke="rgba(15, 23, 42, 0.5)" strokeWidth="0.75" />
        <line x1="40" y1="150" x2="40" y2="25" stroke="rgba(15, 23, 42, 0.5)" strokeWidth="0.75" />

        {/* Traditional Yield Curve (Flat) */}
        <path 
          d="M40 142 Q100 135 160 128 T280 115" 
          fill="none" 
          stroke="rgba(15, 23, 42, 0.25)" 
          strokeWidth="1.25" 
          strokeDasharray="4 4" 
        />
        
        {/* BriqX Accelerated Curve (Exponential Compound) */}
        <path 
          d={isHovered ? "M40 142 C90 138, 140 100, 200 60 C240 33, 260 22, 280 20" : "M40 142 C90 138, 140 120, 200 100 C240 85, 260 78, 280 75"} 
          fill="none" 
          stroke="#0047FF" 
          strokeWidth="2.5" 
          strokeLinecap="round"
          style={{ transition: "d 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }}
        />

        {/* Interactive tracking crosshair on Hover */}
        {isHovered ? (
          <g>
            <line x1="200" y1="150" x2="200" y2="60" stroke="#0047FF" strokeWidth="0.75" strokeDasharray="2 2" />
            <line x1="40" y1="60" x2="200" y2="60" stroke="#0047FF" strokeWidth="0.75" strokeDasharray="2 2" />
            
            <circle cx="200" cy="60" r="4" fill="#0047FF" />
            <circle cx="200" cy="60" r="8" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" />
            
            <rect x="205" y="42" width="65" height="15" rx="2" fill="#0F172A" />
            <text x="210" y="52" fill="#FFFFFF" fontSize="6.5" fontFamily="monospace" fontWeight="bold">IRR // 28.4%</text>
          </g>
        ) : (
          <g>
            <circle cx="200" cy="100" r="3.5" fill="#0047FF" opacity="0.6" />
          </g>
        )}

        {/* Coordinate Text Labels */}
        <text x="35" y="152" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="end">Y0</text>
        <text x="100" y="158" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="middle">Y1</text>
        <text x="160" y="158" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="middle">Y2</text>
        <text x="220" y="158" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="middle">Y3</text>
        <text x="280" y="158" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="middle">Y4</text>
        
        <text x="32" y="32" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="end">$100M</text>
        <text x="32" y="92" fill="rgba(15, 23, 42, 0.4)" fontSize="5.5" fontFamily="monospace" textAnchor="end">$10M</text>
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   5. NETWORK GLOBE (3D Wireframe Globe & Hub Pings)
   ────────────────────────────────────────────────────────── */
export function NetworkGlobe({ isHovered = false }: GraphicProps) {
  return (
    <div className="w-full relative overflow-hidden bg-white border border-gray-100 rounded-lg p-4 select-none" style={{ height: "200px" }}>
      <svg className="w-full h-full" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Globe outer grid outline */}
        <circle cx="160" cy="90" r="64" stroke="rgba(15, 23, 42, 0.08)" strokeWidth="1" />
        
        {/* Orbit paths */}
        <ellipse cx="160" cy="90" rx="64" ry="24" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />
        <ellipse cx="160" cy="90" rx="64" ry="42" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />
        <ellipse cx="160" cy="90" rx="24" ry="64" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />
        <ellipse cx="160" cy="90" rx="42" ry="64" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />
        
        {/* Vertical/Horizontal spine lines */}
        <line x1="96" y1="90" x2="224" y2="90" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />
        <line x1="160" y1="26" x2="160" y2="154" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />

        {/* Global Hub Nodes */}
        <g>
          {/* Mumbai Node (Primary) */}
          <circle cx="160" cy="90" r="4.5" fill="#0047FF" />
          <circle cx="160" cy="90" r="9" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" />
          <text x="160" y="80" fill="#0F172A" fontSize="5.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">MUMBAI [HQ]</text>
          
          {/* NYC Hub */}
          <circle cx="112" cy="74" r="3" fill="#0047FF" />
          <circle cx="112" cy="74" r="6.5" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" style={{ animationDelay: "0.5s" }} />
          <text x="106" y="69" fill="rgba(15, 23, 42, 0.5)" fontSize="4.5" fontFamily="monospace">NEW_YORK</text>

          {/* London Hub */}
          <circle cx="140" cy="50" r="3" fill="#0047FF" />
          <text x="140" y="44" fill="rgba(15, 23, 42, 0.5)" fontSize="4.5" fontFamily="monospace" textAnchor="middle">LONDON</text>

          {/* Singapore Hub */}
          <circle cx="205" cy="115" r="3" fill="#0047FF" />
          <circle cx="205" cy="115" r="6.5" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" style={{ animationDelay: "1s" }} />
          <text x="210" y="125" fill="rgba(15, 23, 42, 0.5)" fontSize="4.5" fontFamily="monospace">SINGAPORE</text>
        </g>

        {/* Laser connection arcs drawing on hover */}
        {isHovered && (
          <g stroke="#0047FF" strokeWidth="1" strokeLinecap="round" opacity="0.8">
            <path d="M112 74 Q136 82 160 90" strokeDasharray="100" strokeDashoffset="100" className="anim-draw" />
            <path d="M140 50 Q150 70 160 90" strokeDasharray="100" strokeDashoffset="100" className="anim-draw" style={{ animationDelay: "0.2s" }} />
            <path d="M205 115 Q182 102 160 90" strokeDasharray="100" strokeDashoffset="100" className="anim-draw" style={{ animationDelay: "0.4s" }} />
          </g>
        )}

        {/* Ticker info */}
        <text x="160" y="166" fill="rgba(15, 23, 42, 0.3)" fontSize="6" fontFamily="monospace" textAnchor="middle">
          {isHovered ? "ACTIVE_CONNECTION // 4_SITES_ONLINE" : "ORBITAL_SCANNER // PINGING..."}
        </text>
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   6. TIMELINE TRACK (Rolling 6-Month Timeline)
   ────────────────────────────────────────────────────────── */
export function TimelineTrack({ isHovered = false }: GraphicProps) {
  return (
    <div className="w-full relative overflow-hidden bg-white border border-gray-100 rounded-lg p-4 select-none" style={{ height: "200px" }}>
      <svg className="w-full h-full" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Timeline main shaft line */}
        <line x1="30" y1="90" x2="290" y2="90" stroke="rgba(15, 23, 42, 0.1)" strokeWidth="4" strokeLinecap="round" />
        
        {/* Active progress fill */}
        <line 
          x1="30" 
          y1="90" 
          x2={isHovered ? "210" : "120"} 
          y2="90" 
          stroke="#0047FF" 
          strokeWidth="4" 
          strokeLinecap="round" 
          style={{ transition: "x2 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }}
        />

        {/* Stages */}
        <g>
          {/* Phase 1: Apply */}
          <circle cx="30" cy="90" r="8" fill="#0047FF" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="30" cy="90" r="13" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" />
          <text x="30" y="70" fill="#0F172A" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">M01</text>
          <text x="30" y="112" fill="rgba(15, 23, 42, 0.7)" fontSize="6.5" fontFamily="var(--font-body)" textAnchor="middle">APPLICATIONS</text>
          
          {/* Phase 2: LOI & Setup */}
          <circle cx="120" cy="90" r="8" fill="#0047FF" stroke="#FFFFFF" strokeWidth="2.5" />
          {isHovered && <circle cx="120" cy="90" r="13" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" />}
          <text x="120" y="70" fill="#0F172A" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">M03</text>
          <text x="120" y="112" fill="rgba(15, 23, 42, 0.7)" fontSize="6.5" fontFamily="var(--font-body)" textAnchor="middle">LOI SECURED</text>

          {/* Phase 3: Live Pilot Deployment */}
          <circle cx="210" cy="90" r="8" fill={isHovered ? "#0047FF" : "#94A3B8"} stroke="#FFFFFF" strokeWidth="2.5" style={{ transition: "fill 0.3s" }} />
          {isHovered && <circle cx="210" cy="90" r="13" stroke="#0047FF" strokeWidth="0.5" className="anim-sonar" style={{ animationDelay: "0.4s" }} />}
          <text x="210" y="70" fill={isHovered ? "#0047FF" : "#475569"} fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">M05</text>
          <text x="210" y="112" fill="rgba(15, 23, 42, 0.7)" fontSize="6.5" fontFamily="var(--font-body)" textAnchor="middle">LIVE DEPLOY</text>

          {/* Phase 4: Cohort Graduation */}
          <circle cx="290" cy="90" r="8" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="290" y="70" fill="#475569" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">M06</text>
          <text x="290" y="112" fill="rgba(15, 23, 42, 0.7)" fontSize="6.5" fontFamily="var(--font-body)" textAnchor="middle">DEMO DAY</text>
        </g>

        {/* Active cohort indicator */}
        <text x="30" y="160" fill="rgba(15, 23, 42, 0.3)" fontSize="6.5" fontFamily="monospace">TIMELINE // COHORT_01_TRACK</text>
        <text x="290" y="160" fill="#0047FF" fontSize="6.5" fontFamily="monospace" textAnchor="end">CYCLE: ROLLING_6M</text>
      </svg>
    </div>
  );
}
