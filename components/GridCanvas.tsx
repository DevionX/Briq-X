"use client";

import React, { useEffect, useRef } from "react";

export default function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    // Grid configuration
    const gridSize = 48; // size of grid cells in pixels
    const gridColor = "rgba(15, 23, 42, 0.035)"; // subtle gray
    const gridDotColor = "rgba(15, 23, 42, 0.08)"; // tiny dots at joints

    // Particle class representing floating packets of data
    class Packet {
      x!: number;
      y!: number;
      speed!: number;
      dir!: "h" | "v"; // horizontal or vertical direction
      step!: number; // current step multiplier
      length!: number; // particle size length
      alpha!: number;
      color!: string;

      constructor() {
        this.reset();
        // Stagger spawn positions randomly
        this.x = Math.round((Math.random() * width) / gridSize) * gridSize;
        this.y = Math.round((Math.random() * height) / gridSize) * gridSize;
      }

      reset() {
        this.dir = Math.random() > 0.5 ? "h" : "v";
        this.speed = (Math.random() * 0.8 + 0.4) * (Math.random() > 0.5 ? 1 : -1);
        this.length = Math.random() * 24 + 8;
        this.alpha = Math.random() * 0.35 + 0.15;
        this.color = `rgba(0, 71, 255, ${this.alpha})`; // Cobalt Blue particle tint
        
        if (this.dir === "h") {
          this.x = this.speed > 0 ? -50 : width + 50;
          this.y = Math.round((Math.random() * height) / gridSize) * gridSize;
        } else {
          this.x = Math.round((Math.random() * width) / gridSize) * gridSize;
          this.y = this.speed > 0 ? -50 : height + 50;
        }
      }

      update() {
        // Elastic interactive acceleration near mouse
        let speedMult = 1;
        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (mouseRef.current.active && dist < 180) {
          // Push factor or speed-up near mouse
          speedMult = 1.0 + (180 - dist) / 35;
        }

        if (this.dir === "h") {
          this.x += this.speed * speedMult;
          // Align vertical grid coordinates precisely
          this.y = Math.round(this.y / gridSize) * gridSize;
        } else {
          this.x = Math.round(this.x / gridSize) * gridSize;
          this.y += this.speed * speedMult;
        }

        // Out of bounds check
        if (this.dir === "h") {
          if ((this.speed > 0 && this.x > width + 50) || (this.speed < 0 && this.x < -50)) {
            this.reset();
          }
        } else {
          if ((this.speed > 0 && this.y > height + 50) || (this.speed < 0 && this.y < -50)) {
            this.reset();
          }
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.strokeStyle = this.color;
        context.lineWidth = 1.5;
        
        if (this.dir === "h") {
          context.moveTo(this.x, this.y);
          context.lineTo(this.x - (this.speed > 0 ? this.length : -this.length), this.y);
        } else {
          context.moveTo(this.x, this.y);
          context.lineTo(this.x, this.y - (this.speed > 0 ? this.length : -this.length));
        }
        context.stroke();
      }
    }

    const packets: Packet[] = [];
    const packetCount = 28;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      // Re-initialize or spawn missing packets
      if (packets.length === 0) {
        for (let i = 0; i < packetCount; i++) {
          packets.push(new Packet());
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const onMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    // Animation Loop
    const render = () => {
      // Clear canvas with a white blueprint base
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);

      // 1. Draw fine grid lines
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 0.5;

      // Vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Draw tiny coordinate cross-dots at intersections
      ctx.fillStyle = gridDotColor;
      for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }

      // 3. Draw a very subtle radial vignette highlight under the cursor
      if (mouseRef.current.active) {
        const radGrd = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          240
        );
        radGrd.addColorStop(0, "rgba(0, 71, 255, 0.035)");
        radGrd.addColorStop(1, "rgba(255, 255, 255, 0)");
        
        ctx.fillStyle = radGrd;
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Update and draw flow packets
      packets.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        display: "block",
      }}
      aria-hidden="true"
    />
  );
}
