"use client";

import { useEffect, useRef } from "react";

const GLYPHS = ["{ }", "</>", "=>", ";", "[ ]", "( )", "&&", "::", "#", "λ", "0x", "//"];

type P = { x: number; y: number; vx: number; vy: number; g: string; s: number; a: number };

/**
 * Drifting code glyphs that link up with thin lines near each other and the cursor.
 * Decorative only: hidden from assistive tech, still for reduced motion, paused off-screen.
 */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let ps: P[] = [];
    let raf = 0;
    let visible = true;

    let ink = "";
    let accent = "";
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue("--muted").trim();
      accent = cs.getPropertyValue("--accent").trim();
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(48, (w * h) / 26000));
      ps = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        g: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        s: 11 + Math.random() * 9,
        a: 0.25 + Math.random() * 0.45,
      }));
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h);
      ctx!.textAlign = "center";
      ctx!.textBaseline = "middle";

      for (const p of ps) {
        if (!still) {
          // Gentle push away from the cursor.
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 140 * 140 && d2 > 1) {
            const f = 0.6 / Math.sqrt(d2);
            p.vx += dx * f * 0.05;
            p.vy += dy * f * 0.05;
          }
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.vx += (Math.random() - 0.5) * 0.01;
          p.vy += (Math.random() - 0.5) * 0.01;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = w + 20;
          if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20;
          if (p.y > h + 20) p.y = -20;
        }
      }

      // Links between near neighbours, brighter near the cursor.
      ctx!.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const a = ps[i];
          const b = ps[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 180;
            ctx!.strokeStyle = near ? accent : ink;
            ctx!.globalAlpha = (1 - d / 130) * (near ? 0.55 : 0.18);
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      for (const p of ps) {
        const near = Math.hypot(p.x - mouse.x, p.y - mouse.y) < 160;
        ctx!.globalAlpha = near ? 0.95 : p.a;
        ctx!.fillStyle = near ? accent : ink;
        ctx!.font = `500 ${p.s}px ${mono}`;
        ctx!.fillText(p.g, p.x, p.y);
      }
      ctx!.globalAlpha = 1;

      if (!still && visible) raf = requestAnimationFrame(frame);
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (still) frame();
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    const onVis = () => {
      visible = !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    };
    // Redraw in the new colours when the theme flips.
    const mo = new MutationObserver(() => {
      readColors();
      if (still) frame();
    });

    readColors();
    const mono = getComputedStyle(document.body).getPropertyValue("--font-plex-mono").trim() || "ui-monospace";
    resize();
    frame();
    io.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(90deg,rgb(0_0_0/0.25),rgb(0_0_0/0.25)_35%,#000_75%)] max-lg:[mask-image:linear-gradient(180deg,rgb(0_0_0/0.3),#000)]" />;
}
