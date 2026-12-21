import { useCallback, useEffect, useRef, useState } from "react";

type PillDef = {
  label: string;
  bg: string;
  text: string;
  border: string;
};

const PILL_DEFS: PillDef[] = [
  { label: "UI / UX Design", bg: "#7c3aed", text: "#ffffff", border: "#c084fc" },
  { label: "Product Design", bg: "#1e1b4b", text: "#e0e7ff", border: "#6366f1" },
  { label: "Figma", bg: "#241738", text: "#f5f3ff", border: "#a855f7" },
  { label: "Design Systems", bg: "#0f2942", text: "#bae6fd", border: "#38bdf8" },
  { label: "Prototyping", bg: "#134030", text: "#d1fae5", border: "#34d399" },
  { label: "Motion", bg: "#3b1332", text: "#fce7f3", border: "#f472b6" },
  { label: "User Flows", bg: "#1f2937", text: "#f3f4f6", border: "#9ca3af" },
  { label: "AI / LLMOps", bg: "#2e1065", text: "#ede9fe", border: "#c084fc" },
  { label: "React", bg: "#0c2d48", text: "#7dd3fc", border: "#38bdf8" },
  { label: "Branding", bg: "#3b2314", text: "#ffedd5", border: "#fb923c" },
  { label: "Flex", bg: "#18181b", text: "#ffffff", border: "#71717a" },
  { label: "Local Grocer", bg: "#14532d", text: "#dcfce7", border: "#4ade80" },
  { label: "First Show", bg: "#191816", text: "#4ade5a", border: "#4ade5a" },
  { label: "HealthEase", bg: "#1e3a8a", text: "#dbeafe", border: "#60a5fa" },
  { label: "Toki Moki", bg: "#5c32a6", text: "#ffffff", border: "#e879f9" },
];

type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  w: number;
  h: number;
  dragging: boolean;
};

const GRAVITY = 0.55;
const FRICTION = 0.992;
const BOUNCE = 0.62;
const WALL_BOUNCE = 0.68;

/** Milkshake Studio-inspired interactive physics playground for the Home hero. */
export default function HeroPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bodiesRef = useRef<Body[]>([]);
  const dragRef = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);
  const [ready, setReady] = useState(false);

  const initBodies = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const width = el.clientWidth;

    bodiesRef.current = PILL_DEFS.map((_, i) => {
      const pill = pillRefs.current[i];
      const w = pill ? pill.offsetWidth : 120;
      const h = pill ? pill.offsetHeight : 42;
      const cols = Math.max(2, Math.floor((width - 40) / 145));
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = Math.min(
        width - w / 2 - 12,
        Math.max(w / 2 + 12, 60 + col * ((width - 120) / Math.max(1, cols - 1)) + (Math.random() - 0.5) * 40)
      );
      const y = -40 - row * 56 - Math.random() * 45;
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * 3.2,
        vy: Math.random() * 1.5,
        angle: (Math.random() - 0.5) * 0.45,
        va: (Math.random() - 0.5) * 0.03,
        w,
        h,
        dragging: false,
      };
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    initBodies();
    setReady(true);

    let rafId = 0;
    const step = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const bodies = bodiesRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (!b.dragging) {
          b.vy += GRAVITY;
          b.vx *= FRICTION;
          b.vy *= FRICTION;
          b.va *= 0.96;

          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.va;

          const hw = b.w / 2;
          const hh = b.h / 2;

          if (b.x - hw < 8) {
            b.x = 8 + hw;
            b.vx = Math.abs(b.vx) * WALL_BOUNCE;
            b.va += b.vy * 0.002;
          } else if (b.x + hw > width - 8) {
            b.x = width - 8 - hw;
            b.vx = -Math.abs(b.vx) * WALL_BOUNCE;
            b.va -= b.vy * 0.002;
          }

          if (b.y + hh > height - 8) {
            b.y = height - 8 - hh;
            b.vy = -Math.abs(b.vy) * BOUNCE;
            b.vx *= 0.88;
            b.va *= 0.82;
            if (Math.abs(b.vy) < 0.7) b.vy = 0;
          }
          if (b.y - hh < 8 && b.vy < 0) {
            b.y = 8 + hh;
            b.vy = Math.abs(b.vy) * BOUNCE;
          }
        }
      }

      // Simple AABB-soft separation between pills so they pile up naturally
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const overlapX = (a.w + b.w) * 0.46 - Math.abs(dx);
          const overlapY = (a.h + b.h) * 0.48 - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const sign = dx === 0 ? 1 : Math.sign(dx);
              const shift = overlapX * 0.5;
              if (!a.dragging) a.x -= sign * shift;
              if (!b.dragging) b.x += sign * shift;
              const avgVx = (a.vx + b.vx) * 0.5;
              if (!a.dragging) a.vx = avgVx - sign * 0.35;
              if (!b.dragging) b.vx = avgVx + sign * 0.35;
            } else {
              const sign = dy === 0 ? 1 : Math.sign(dy);
              const shift = overlapY * 0.5;
              if (!a.dragging) a.y -= sign * shift;
              if (!b.dragging) b.y += sign * shift;
              if (!a.dragging && !b.dragging) {
                const avgVy = (a.vy + b.vy) * 0.5;
                a.vy = avgVy - sign * 0.25;
                b.vy = avgVy + sign * 0.25;
              }
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        const pill = pillRefs.current[i];
        const b = bodies[i];
        if (!pill) continue;
        pill.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0) rotate(${b.angle}rad)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    const onResize = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      for (const b of bodiesRef.current) {
        b.x = Math.min(width - b.w / 2 - 8, Math.max(b.w / 2 + 8, b.x));
        b.y = Math.min(height - b.h / 2 - 8, b.y);
      }
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [initBodies]);

  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    const b = bodiesRef.current[index];
    if (!el || !b) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    b.dragging = true;
    b.vx = 0;
    b.vy = 0;
    dragRef.current = {
      index,
      offsetX: b.x - px,
      offsetY: b.y - py,
      lastX: px,
      lastY: py,
      lastT: performance.now(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = containerRef.current;
    if (!drag || !el) return;
    const b = bodiesRef.current[drag.index];
    if (!b) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastT);

    b.vx = ((px - drag.lastX) / dt) * 16;
    b.vy = ((py - drag.lastY) / dt) * 16;
    b.va = Math.max(-0.18, Math.min(0.18, b.vx * 0.008));
    b.x = px + drag.offsetX;
    b.y = py + drag.offsetY;

    drag.lastX = px;
    drag.lastY = py;
    drag.lastT = now;
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    if (!drag) return;
    const b = bodiesRef.current[drag.index];
    if (b) {
      b.dragging = false;
      b.vx = Math.max(-24, Math.min(24, b.vx));
      b.vy = Math.max(-24, Math.min(24, b.vy));
    }
    dragRef.current = null;
  };

  return (
    <section
      aria-label="Interactive design skills playground"
      className="relative overflow-hidden rounded-[22px] sm:rounded-[30px] border border-[#2a223d] bg-[#120e1e]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-4 sm:px-7 sm:pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#c084fc] sm:text-[12px]">
          Grab, drag &amp; toss
        </p>
        <button
          type="button"
          onClick={initBodies}
          className="pointer-events-auto rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-[#f5f3ff] transition-colors hover:bg-white/15"
        >
          Drop again ↻
        </button>
      </div>

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[240px] w-full touch-none select-none overflow-hidden sm:h-[280px]"
      >
        {PILL_DEFS.map((pill, i) => (
          <div
            key={pill.label}
            ref={(node) => {
              pillRefs.current[i] = node;
            }}
            onPointerDown={(e) => handlePointerDown(i, e)}
            style={{
              backgroundColor: pill.bg,
              color: pill.text,
              borderColor: pill.border,
              opacity: ready ? 1 : 0,
            }}
            className="absolute left-0 top-0 cursor-grab rounded-full border px-4 py-2 text-[13px] font-bold tracking-[-0.01em] shadow-[0_10px_24px_rgba(0,0,0,0.45)] active:cursor-grabbing sm:px-5 sm:py-2.5 sm:text-[15px] will-change-transform"
          >
            {pill.label}
          </div>
        ))}
      </div>
    </section>
  );
}
