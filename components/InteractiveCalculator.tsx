"use client";

import React, { useState } from "react";

export default function InteractiveCalculator() {
  const [funding, setFunding] = useState(100000); // default $100,000
  const [equity, setEquity] = useState(5); // default 5%
  const [growth, setGrowth] = useState(5); // default 5x growth

  // Calculations
  const impliedValuation = (funding / (equity / 100));
  const postIncValuation = impliedValuation * growth;
  const founderEquityVal = postIncValuation * ((100 - equity) / 100);
  const incubatorEquityVal = postIncValuation * (equity / 100);

  // Formatting helpers
  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `$${(val / 1000000).toFixed(2)}M`;
    }
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="card card-accent" style={{ background: "#FFFFFF", zIndex: 10, maxWidth: "100%", width: "500px" }}>
      {/* Technical Header */}
      <div className="crosshair cross-tl" />
      <div className="crosshair cross-tr" />
      <div className="crosshair cross-bl" />
      <div className="crosshair cross-br" />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--s-4)", borderBottom: "1px solid var(--border)", paddingBottom: "var(--s-3)" }}>
        <span className="code-tag">SIMULATOR // VALUATION_ENGINE</span>
        <span className="badge badge-accent">COHORT_1_ACTIVE</span>
      </div>

      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: "700", marginBottom: "var(--s-4)", color: "var(--tx-1)" }}>
        Incubation Growth & Dilution
      </h3>

      {/* Input Sliders */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)", marginBottom: "var(--s-5)" }}>
        {/* Slider 1: Funding */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--s-1)", fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--tx-3)" }}>INCUBATOR FUNDING</span>
            <span style={{ color: "var(--accent)", fontWeight: "bold" }}>{formatCurrency(funding)}</span>
          </div>
          <input 
            type="range" 
            min="25000" 
            max="250000" 
            step="5000" 
            value={funding}
            onChange={(e) => setFunding(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--accent)", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--tx-4)", marginTop: "2px" }}>
            <span>$25K</span>
            <span>$250K</span>
          </div>
        </div>

        {/* Slider 2: Equity Stake */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--s-1)", fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--tx-3)" }}>EQUITY ALLOCATED</span>
            <span style={{ color: "var(--accent)", fontWeight: "bold" }}>{equity}%</span>
          </div>
          <input 
            type="range" 
            min="2" 
            max="10" 
            step="0.5" 
            value={equity}
            onChange={(e) => setEquity(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--accent)", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--tx-4)", marginTop: "2px" }}>
            <span>2%</span>
            <span>10%</span>
          </div>
        </div>

        {/* Slider 3: Expected Growth Multiple */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--s-1)", fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--tx-3)" }}>EXPECTED GROWTH (3 YRS)</span>
            <span style={{ color: "var(--accent)", fontWeight: "bold" }}>{growth}x</span>
          </div>
          <input 
            type="range" 
            min="2" 
            max="15" 
            step="1" 
            value={growth}
            onChange={(e) => setGrowth(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--accent)", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--tx-4)", marginTop: "2px" }}>
            <span>2x</span>
            <span>15x</span>
          </div>
        </div>
      </div>

      {/* Outputs / Calculations */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--s-4)", borderTop: "1px solid var(--border)", paddingTop: "var(--s-4)", marginBottom: "var(--s-5)" }}>
        <div style={{ background: "var(--bg-subtle)", padding: "var(--s-3)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: "0.65rem", color: "var(--tx-4)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Day 1 Implied Val</div>
          <div style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)", fontWeight: "800", color: "var(--tx-1)", marginTop: "2px" }}>
            {formatCurrency(impliedValuation)}
          </div>
        </div>
        <div style={{ background: "var(--bg-subtle)", padding: "var(--s-3)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: "0.65rem", color: "var(--tx-4)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Year 3 Estimated Val</div>
          <div style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)", fontWeight: "800", color: "#0047FF", marginTop: "2px" }}>
            {formatCurrency(postIncValuation)}
          </div>
        </div>
      </div>

      {/* Interactive Graph (Split Bar) */}
      <div style={{ marginBottom: "var(--s-4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--tx-3)", marginBottom: "6px" }}>
          <span>FOUNDERS RETAINED ({100 - equity}%)</span>
          <span>BriqX ({equity}%)</span>
        </div>
        
        {/* Visual progress bar split */}
        <div style={{ width: "100%", height: "16px", background: "rgba(15, 23, 42, 0.05)", borderRadius: "var(--r-sm)", overflow: "hidden", display: "flex", border: "1px solid var(--border)" }}>
          <div style={{ width: `${100 - equity}%`, background: "#0F172A", transition: "width 0.3s" }} />
          <div style={{ width: `${equity}%`, background: "#0047FF", transition: "width 0.3s" }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: "bold", marginTop: "6px" }}>
          <span style={{ color: "var(--tx-2)" }}>{formatCurrency(founderEquityVal)}</span>
          <span style={{ color: "#0047FF" }}>{formatCurrency(incubatorEquityVal)}</span>
        </div>
      </div>

      <div style={{ fontSize: "0.65rem", color: "var(--tx-4)", textAlign: "center", fontStyle: "italic", borderTop: "1px solid var(--border)", paddingTop: "8px" }}>
        *Calculations assume zero further dilutive rounds and are for illustrative planning purposes.
      </div>
    </div>
  );
}
