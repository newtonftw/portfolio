import { useCallback, useEffect, useRef, useState } from "react";

type NodeDef = {
  label: string;
  meta: string;
  accent: string;
  href?: string;
};

const NODES: NodeDef[] = [
  { label: "Product Strategy", meta: "01", accent: "#c084fc" },
  { label: "UI / UX Design", meta: "02", accent: "#8b5cf6" },
  { label: "Design Systems", meta: "03", accent: "#38bdf8" },
  { label: "Information Architecture", meta: "04", accent: "#818cf8" },
  { label: "Prototyping", meta: "05", accent: "#34d399" },
  { label: "Motion Craft", meta: "06", accent: "#f472b6" },
  { label: "Figma", meta: "TOOL", accent: "#a855f7" },
  { label: "React & TypeScript", meta: "CODE", accent: "#38bdf8" },
  { label: "LLMOps UI", meta: "AI", accent: "#c084fc" },
  { label: "Flex", meta: "CASE", accent: "#a1a1aa", href: "/flex/" },
  { label: "Local Grocer", meta: "CASE", accent: "#4ade80", href: "/localgrocer/" },
  { label: "First Show", meta: "CASE", accent: "#4ade5a", href: "/firstshow/" },
  { label: "HealthEase", meta: "CASE", accent: "#60a5fa", href: "/healthease/" },
  { label: "Toki Moki", meta: "CASE", accent: "#e879f9", href: "/tokimoki/" },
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

const PAD = 14;
const GRAVITY = 0.38;
const DAMPING = 0.99;

/** Refined, interactive studio capability board with gentle physics and cursor reactivity. */
export default function HeroPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bodiesRef = useRef<Body[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const dragRef = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
    moved: boolean;
  } | null>(null);
  const [ready, setReady] = useState(false);

  const layoutBodies = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const width = el.clientWidth;
    const cols = Math.max(2, Math.floor((width - 48) / 165));

    bodiesRef.current = NODES.map((_, i) => {
      const node = itemRefs.current[i];
      const w = node ? node.offsetWidth : 150;
      const h = node ? node.offsetHeight : 44;
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = Math.min(
        width - w / 2 - PAD,
        Math.max(
          w / 2 + PAD,
          64 + col * ((width - 128) / Math.max(1, cols - 1)) + (Math.random() - 0.5) * 32
        )
      );
      const y = -28 - row * 58 - Math.random() * 28;
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * 2.2,
        vy: Math.random() * 1.2,
        angle: (Math.random() - 0.5) * 0.22,
        va: (Math.random() - 0.5) * 0.015,
        w,
        h,
        dragging: false,
      };
    });
  }, []);

  const scatter = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const cx = el.clientWidth / 2;
    const cy = el.clientHeight * 0.55;
    for (const b of bodiesRef.current) {
      if (b.dragging) continue;
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.max(40, Math.hypot(dx, dy));
      const impulse = Math.min(13, 950 / dist);
      b.vx += (dx / dist) * impulse + (Math.random() - 0.5) * 4;
      b.vy += (dy / dist) * impulse - 6 - Math.random() * 3;
      b.va += (Math.random() - 0.5) * 0.08;
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    layoutBodies();
    setReady(true);

    let rafId = 0;
    const step = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const bodies = bodiesRef.current;
      const ptr = pointerRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const node = itemRefs.current[i];
        if (node) {
          b.w = node.offsetWidth || b.w;
          b.h = node.offsetHeight || b.h;
        }

        if (!b.dragging) {
          b.vy += GRAVITY;

          // Subtle magnetic cursor parting so hovering feels alive and tactile
          if (ptr.active) {
            const dx = b.x - ptr.x;
            const dy = b.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            const radius = 105;
            if (dist > 0 && dist < radius) {
              const force = (1 - dist / radius) * 0.55;
              b.vx += (dx / dist) * force;
              b.vy += (dy / dist) * force * 0.6;
            }
          }

          b.vx *= DAMPING;
          b.vy *= DAMPING;
          b.va *= 0.94;
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.va;

          const hw = b.w / 2;
          const hh = b.h / 2;

          if (b.x - hw < PAD) {
            b.x = PAD + hw;
            b.vx = Math.abs(b.vx) * 0.55;
          } else if (b.x + hw > width - PAD) {
            b.x = width - PAD - hw;
            b.vx = -Math.abs(b.vx) * 0.55;
          }

          if (b.y + hh > height - PAD) {
            b.y = height - PAD - hh;
            b.vy = -Math.abs(b.vy) * 0.45;
            b.vx *= 0.88;
            b.va *= 0.8;
            if (Math.abs(b.vy) < 0.6) b.vy = 0;
          }

          if (b.y - hh < PAD && b.vy < 0) {
            b.y = PAD + hh;
            b.vy = Math.abs(b.vy) * 0.5;
          }
        }
      }

      // Soft overlap resolution so cards settle cleanly without jitter
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const overlapX = (a.w + b.w) * 0.47 - Math.abs(dx);
          const overlapY = (a.h + b.h) * 0.49 - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const sign = dx === 0 ? 1 : Math.sign(dx);
              const shift = overlapX * 0.48;
              if (!a.dragging) a.x -= sign * shift;
              if (!b.dragging) b.x += sign * shift;
              const avgVx = (a.vx + b.vx) * 0.5;
              if (!a.dragging) a.vx = avgVx - sign * 0.2;
              if (!b.dragging) b.vx = avgVx + sign * 0.2;
            } else {
              const sign = dy === 0 ? 1 : Math.sign(dy);
              const shift = overlapY * 0.48;
              if (!a.dragging) a.y -= sign * shift;
              if (!b.dragging) b.y += sign * shift;
              if (!a.dragging && !b.dragging) {
                const avgVy = (a.vy + b.vy) * 0.5;
                a.vy = avgVy - sign * 0.15;
                b.vy = avgVy + sign * 0.15;
              }
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const node = itemRefs.current[i];
        if (!node) continue;
        node.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0) rotate(${b.angle}rad)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    const onResize = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      for (const b of bodiesRef.current) {
        b.x = Math.min(width - b.w / 2 - PAD, Math.max(b.w / 2 + PAD, b.x));
        b.y = Math.min(height - b.h / 2 - PAD, b.y);
      }
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [layoutBodies]);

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
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    pointerRef.current = { x: px, y: py, active: true };

    const drag = dragRef.current;
    if (!drag) return;
    const b = bodiesRef.current[drag.index];
    if (!b) return;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastT);

    if (Math.hypot(px - drag.lastX, py - drag.lastY) > 2) {
      drag.moved = true;
    }

    b.vx = ((px - drag.lastX) / dt) * 14;
    b.vy = ((py - drag.lastY) / dt) * 14;
    b.va = Math.max(-0.1, Math.min(0.1, b.vx * 0.005));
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
      b.vx = Math.max(-18, Math.min(18, b.vx));
      b.vy = Math.max(-18, Math.min(18, b.vy));
    }
    if (!drag.moved) {
      const target = NODES[drag.index]?.href;
      if (target) {
        window.location.href = target;
      }
    }
    dragRef.current = null;
  };

  return (
    <section
      aria-label="Interactive capabilities and case studies canvas"
      className="relative overflow-hidden rounded-[22px] sm:rounded-[30px] border border-[#2a223d] bg-[#100d1b]"
    >
      {/* Subtle studio artboard dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(192,132,252,0.28) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Minimal editorial header */}
      <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#c084fc] shadow-[0_0_10px_#c084fc]"
          />
          <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#b8b0cc]">
            Studio Index · Drag or click a case study
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={scatter}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[12px] font-medium text-[#e9e4f5] transition-colors hover:border-[#c084fc]/50 hover:bg-white/[0.09]"
          >
            Scatter
          </button>
          <button
            type="button"
            onClick={layoutBodies}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[12px] font-medium text-[#e9e4f5] transition-colors hover:border-[#c084fc]/50 hover:bg-white/[0.09]"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="relative h-[250px] w-full touch-none select-none overflow-hidden sm:h-[280px]"
      >
        {NODES.map((node, i) => (
          <div
            key={node.label}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            onPointerDown={(e) => handlePointerDown(i, e)}
            style={{ opacity: ready ? 1 : 0 }}
            className="group absolute left-0 top-0 flex cursor-grab items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#171326]/90 px-4 py-2 text-[#f5f3ff] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-colors hover:border-[#c084fc]/60 active:cursor-grabbing sm:px-5 sm:py-2.5 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full"
              style={{
                backgroundColor: node.accent,
                boxShadow: `0 0 8px ${node.accent}`,
              }}
            />
            <span className="whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em] sm:text-[14px]">
              {node.label}
            </span>
            <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[1.2px] text-[#8e84a8]">
              {node.meta}
            </span>
            {node.href && (
              <span className="text-[11px] text-[#c084fc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
