import { useCallback, useEffect, useRef, useState } from "react";

type ItemDef =
  | { kind: "pill"; label: string; bg: string; text: string; border: string }
  | { kind: "orb"; emoji: string; bg: string; border: string; size: number };

const INITIAL_ITEMS: ItemDef[] = [
  { kind: "pill", label: "UI / UX", bg: "#7c3aed", text: "#ffffff", border: "#d8b4fe" },
  { kind: "orb", emoji: "✨", bg: "#3b0764", border: "#c084fc", size: 50 },
  { kind: "pill", label: "Figma", bg: "#1e1b4b", text: "#e0e7ff", border: "#818cf8" },
  { kind: "orb", emoji: "🎨", bg: "#4a044e", border: "#f472b6", size: 54 },
  { kind: "pill", label: "Motion", bg: "#3b1332", text: "#fce7f3", border: "#f472b6" },
  { kind: "orb", emoji: "⚡", bg: "#422006", border: "#facc15", size: 48 },
  { kind: "pill", label: "Flex", bg: "#18181b", text: "#ffffff", border: "#a1a1aa" },
  { kind: "orb", emoji: "🎬", bg: "#14532d", border: "#4ade80", size: 52 },
  { kind: "pill", label: "Local Grocer", bg: "#14532d", text: "#dcfce7", border: "#4ade80" },
  { kind: "pill", label: "First Show", bg: "#191816", text: "#4ade5a", border: "#4ade5a" },
  { kind: "orb", emoji: "💙", bg: "#172554", border: "#38bdf8", size: 50 },
  { kind: "pill", label: "HealthEase", bg: "#1e3a8a", text: "#dbeafe", border: "#60a5fa" },
  { kind: "pill", label: "Toki Moki", bg: "#5c32a6", text: "#ffffff", border: "#e879f9" },
  { kind: "orb", emoji: "🚀", bg: "#0c2d48", border: "#38bdf8", size: 52 },
  { kind: "pill", label: "React", bg: "#0c2d48", text: "#7dd3fc", border: "#38bdf8" },
  { kind: "orb", emoji: "🔥", bg: "#431407", border: "#fb923c", size: 48 },
];

const EXTRA_ORBS: Array<{ emoji: string; bg: string; border: string }> = [
  { emoji: "✦", bg: "#3b0764", border: "#e879f9" },
  { emoji: "💫", bg: "#1e1b4b", border: "#818cf8" },
  { emoji: "🎯", bg: "#3b1332", border: "#f472b6" },
  { emoji: "🧠", bg: "#0f2942", border: "#38bdf8" },
  { emoji: "🍀", bg: "#14532d", border: "#4ade80" },
  { emoji: "🎧", bg: "#2e1065", border: "#c084fc" },
];

const SPARK_COLORS = ["#c084fc", "#f472b6", "#38bdf8", "#4ade80", "#facc15", "#fb923c"];

type Body = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  w: number;
  h: number;
  squash: number;
  dragging: boolean;
  isOrb: boolean;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
};

type PlaygroundItem = ItemDef & { id: number };

const WALL_PAD = 10;

/** Playful Milkshake-style interactive physics toy box for the Home screen. */
export default function HeroPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const bodiesRef = useRef<Body[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const nextIdRef = useRef(INITIAL_ITEMS.length);
  const zeroGRef = useRef(false);
  const bouncesRef = useRef(0);
  const bounceTextRef = useRef<HTMLSpanElement>(null);

  const dragRef = useRef<{
    id: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);

  const [items, setItems] = useState<PlaygroundItem[]>(() =>
    INITIAL_ITEMS.map((item, id) => ({ ...item, id }))
  );
  const [zeroG, setZeroG] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    zeroGRef.current = zeroG;
  }, [zeroG]);

  const spawnSparks = useCallback((x: number, y: number, count = 12) => {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 2 + Math.random() * 5.5;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.5,
        life: 0,
        maxLife: 24 + Math.random() * 18,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        size: 2.5 + Math.random() * 3.5,
      });
    }
  }, []);

  const bumpBounce = useCallback((amount = 1) => {
    bouncesRef.current += amount;
    if (bounceTextRef.current) {
      bounceTextRef.current.textContent = String(bouncesRef.current);
    }
  }, []);

  const makeBody = useCallback((item: PlaygroundItem, width: number, index: number, dropAt?: { x: number; y: number }): Body => {
    const node = itemRefs.current.get(item.id);
    const w = node ? node.offsetWidth : item.kind === "orb" ? item.size : 112;
    const h = node ? node.offsetHeight : item.kind === "orb" ? item.size : 42;
    if (dropAt) {
      return {
        id: item.id,
        x: Math.min(width - w / 2 - WALL_PAD, Math.max(w / 2 + WALL_PAD, dropAt.x)),
        y: dropAt.y,
        vx: (Math.random() - 0.5) * 8,
        vy: -3 - Math.random() * 4,
        angle: (Math.random() - 0.5) * 0.6,
        va: (Math.random() - 0.5) * 0.14,
        w,
        h,
        squash: 0.25,
        dragging: false,
        isOrb: item.kind === "orb",
      };
    }

    const cols = Math.max(3, Math.floor((width - 40) / 130));
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = Math.min(
      width - w / 2 - WALL_PAD,
      Math.max(
        w / 2 + WALL_PAD,
        55 + col * ((width - 110) / Math.max(1, cols - 1)) + (Math.random() - 0.5) * 44
      )
    );
    const y = -30 - row * 56 - Math.random() * 40;
    return {
      id: item.id,
      x,
      y,
      vx: (Math.random() - 0.5) * 4.5,
      vy: Math.random() * 2,
      angle: (Math.random() - 0.5) * 0.5,
      va: (Math.random() - 0.5) * 0.05,
      w,
      h,
      squash: 0,
      dragging: false,
      isOrb: item.kind === "orb",
    };
  }, []);

  const resetAll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    bouncesRef.current = 0;
    if (bounceTextRef.current) bounceTextRef.current.textContent = "0";
    const base = INITIAL_ITEMS.map((item, id) => ({ ...item, id }));
    nextIdRef.current = base.length;
    setItems(base);
    window.requestAnimationFrame(() => {
      bodiesRef.current = base.map((item, i) => makeBody(item, el.clientWidth, i));
    });
  }, [makeBody]);

  const shockwave = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const cx = el.clientWidth / 2;
    const cy = el.clientHeight * 0.65;
    spawnSparks(cx, cy, 34);
    for (const b of bodiesRef.current) {
      if (b.dragging) continue;
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.max(40, Math.hypot(dx, dy));
      const force = Math.min(22, 1600 / dist);
      b.vx += (dx / dist) * force + (Math.random() - 0.5) * 6;
      b.vy += (dy / dist) * force - 8 - Math.random() * 6;
      b.va += (Math.random() - 0.5) * 0.25;
      b.squash = 0.22;
    }
    bumpBounce(5);
  }, [spawnSparks, bumpBounce]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    bodiesRef.current = items.map((item, i) => makeBody(item, el.clientWidth, i));
    setReady(true);

    let rafId = 0;
    const step = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const bodies = bodiesRef.current;
      const gravity = zeroGRef.current ? 0 : 0.58;
      const friction = zeroGRef.current ? 0.996 : 0.993;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const node = itemRefs.current.get(b.id);
        if (node) {
          b.w = node.offsetWidth || b.w;
          b.h = node.offsetHeight || b.h;
        }
        b.squash *= 0.84;

        if (!b.dragging) {
          b.vy += gravity;
          if (zeroGRef.current) {
            b.vx += Math.sin(performance.now() * 0.001 + b.id) * 0.015;
            b.vy += Math.cos(performance.now() * 0.0012 + b.id) * 0.015;
          }
          b.vx *= friction;
          b.vy *= friction;
          b.va *= 0.975;

          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.va;

          const hw = b.w / 2;
          const hh = b.h / 2;

          if (b.x - hw < WALL_PAD) {
            b.x = WALL_PAD + hw;
            if (Math.abs(b.vx) > 2.2) {
              b.squash = 0.16;
              spawnSparks(WALL_PAD, b.y, 4);
              bumpBounce();
            }
            b.vx = Math.abs(b.vx) * 0.78;
            b.va += b.vy * 0.004;
          } else if (b.x + hw > width - WALL_PAD) {
            b.x = width - WALL_PAD - hw;
            if (Math.abs(b.vx) > 2.2) {
              b.squash = 0.16;
              spawnSparks(width - WALL_PAD, b.y, 4);
              bumpBounce();
            }
            b.vx = -Math.abs(b.vx) * 0.78;
            b.va -= b.vy * 0.004;
          }

          if (b.y + hh > height - WALL_PAD) {
            b.y = height - WALL_PAD - hh;
            if (Math.abs(b.vy) > 3.2) {
              b.squash = Math.min(0.28, Math.abs(b.vy) * 0.015);
              spawnSparks(b.x, height - WALL_PAD, 5);
              bumpBounce();
            }
            b.vy = -Math.abs(b.vy) * (zeroGRef.current ? 0.9 : 0.68);
            b.vx *= 0.92;
            b.va *= 0.86;
            if (!zeroGRef.current && Math.abs(b.vy) < 0.75) b.vy = 0;
          }

          if (b.y - hh < WALL_PAD && b.vy < 0) {
            b.y = WALL_PAD + hh;
            if (Math.abs(b.vy) > 2.5) {
              b.squash = 0.15;
              bumpBounce();
            }
            b.vy = Math.abs(b.vy) * 0.78;
          }
        }
      }

      // Collision between items
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;

          if (a.isOrb && b.isOrb) {
            const minDist = (a.w + b.w) * 0.5;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.5;
              if (!a.dragging) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (!b.dragging) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -0.82 * velAlongNormal;
                if (!a.dragging) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                  a.va -= impulse * 0.01;
                }
                if (!b.dragging) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                  b.va += impulse * 0.01;
                }
                if (Math.abs(velAlongNormal) > 3.5) {
                  a.squash = 0.14;
                  b.squash = 0.14;
                  spawnSparks((a.x + b.x) / 2, (a.y + b.y) / 2, 4);
                }
              }
            }
          } else {
            const overlapX = (a.w + b.w) * 0.45 - Math.abs(dx);
            const overlapY = (a.h + b.h) * 0.47 - Math.abs(dy);
            if (overlapX > 0 && overlapY > 0) {
              if (overlapX < overlapY) {
                const sign = dx === 0 ? 1 : Math.sign(dx);
                const shift = overlapX * 0.5;
                if (!a.dragging) a.x -= sign * shift;
                if (!b.dragging) b.x += sign * shift;
                const rel = Math.abs(a.vx - b.vx);
                const avgVx = (a.vx + b.vx) * 0.5;
                if (!a.dragging) a.vx = avgVx - sign * (0.45 + rel * 0.15);
                if (!b.dragging) b.vx = avgVx + sign * (0.45 + rel * 0.15);
              } else {
                const sign = dy === 0 ? 1 : Math.sign(dy);
                const shift = overlapY * 0.5;
                if (!a.dragging) a.y -= sign * shift;
                if (!b.dragging) b.y += sign * shift;
                if (!a.dragging && !b.dragging) {
                  const avgVy = (a.vy + b.vy) * 0.5;
                  a.vy = avgVy - sign * 0.35;
                  b.vy = avgVy + sign * 0.35;
                }
              }
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const node = itemRefs.current.get(b.id);
        if (!node) continue;
        const sx = 1 + b.squash;
        const sy = 1 - b.squash * 0.75;
        node.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0) rotate(${b.angle}rad) scale(${sx}, ${sy})`;
      }

      // Draw confetti sparks
      const canvas = canvasRef.current;
      if (canvas) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, width, height);
          const nextSparks: Spark[] = [];
          for (const s of sparksRef.current) {
            s.life += 1;
            if (s.life >= s.maxLife) continue;
            s.x += s.vx;
            s.y += s.vy;
            s.vy += zeroGRef.current ? 0 : 0.18;
            s.vx *= 0.96;
            const alpha = 1 - s.life / s.maxLife;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * alpha, 0, Math.PI * 2);
            ctx.fill();
            nextSparks.push(s);
          }
          ctx.globalAlpha = 1;
          sparksRef.current = nextSparks;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    const onResize = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      for (const b of bodiesRef.current) {
        b.x = Math.min(width - b.w / 2 - WALL_PAD, Math.max(b.w / 2 + WALL_PAD, b.x));
        b.y = Math.min(height - b.h / 2 - WALL_PAD, b.y);
      }
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStageClick = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget && e.target !== canvasRef.current) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    // Blast nearby toys & drop sparks
    spawnSparks(px, py, 16);
    for (const b of bodiesRef.current) {
      const dx = b.x - px;
      const dy = b.y - py;
      const dist = Math.hypot(dx, dy);
      if (dist < 170 && dist > 0) {
        const push = (1 - dist / 170) * 14;
        b.vx += (dx / dist) * push;
        b.vy += (dy / dist) * push - 4;
        b.va += (Math.random() - 0.5) * 0.2;
        b.squash = 0.2;
      }
    }

    // Spawn a playful bonus orb (capped at 28 total items so it stays silky smooth)
    if (items.length < 28) {
      const preset = EXTRA_ORBS[Math.floor(Math.random() * EXTRA_ORBS.length)];
      const newItem: PlaygroundItem = {
        kind: "orb",
        id: nextIdRef.current++,
        emoji: preset.emoji,
        bg: preset.bg,
        border: preset.border,
        size: 46 + Math.floor(Math.random() * 10),
      };
      setItems((prev) => [...prev, newItem]);
      bodiesRef.current.push(makeBody(newItem, el.clientWidth, bodiesRef.current.length, { x: px, y: py }));
    }
    bumpBounce();
  };

  const handleItemPointerDown = (id: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const el = containerRef.current;
    const b = bodiesRef.current.find((body) => body.id === id);
    if (!el || !b) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    b.dragging = true;
    b.vx = 0;
    b.vy = 0;
    b.squash = 0.14;
    dragRef.current = {
      id,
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
    const b = bodiesRef.current.find((body) => body.id === drag.id);
    if (!b) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastT);

    b.vx = ((px - drag.lastX) / dt) * 16;
    b.vy = ((py - drag.lastY) / dt) * 16;
    b.va = Math.max(-0.22, Math.min(0.22, b.vx * 0.01));
    b.x = px + drag.offsetX;
    b.y = py + drag.offsetY;

    if (Math.hypot(b.vx, b.vy) > 10) {
      spawnSparks(b.x, b.y, 1);
    }

    drag.lastX = px;
    drag.lastY = py;
    drag.lastT = now;
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    if (!drag) return;
    const b = bodiesRef.current.find((body) => body.id === drag.id);
    if (b) {
      b.dragging = false;
      b.vx = Math.max(-26, Math.min(26, b.vx));
      b.vy = Math.max(-26, Math.min(26, b.vy));
    }
    dragRef.current = null;
  };

  return (
    <section
      aria-label="Interactive design playground"
      className="relative overflow-hidden rounded-[22px] sm:rounded-[30px] border border-[#2a223d] bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.18),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(56,189,248,0.14),transparent_50%),#120e1e]"
    >
      {/* Top arcade bar */}
      <div className="pointer-events-none relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 pt-3.5 sm:px-6 sm:pt-4">
        <div className="flex items-center gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[1.7px] text-[#c084fc] sm:text-[12px]">
            Tap, toss &amp; pop
          </p>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-[#b8b0cc]">
            Bounces: <span ref={bounceTextRef} className="text-white">0</span>
          </span>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setZeroG((prev) => !prev)}
            className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${
              zeroG
                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-[#bae6fd]"
                : "border-white/15 bg-white/5 text-[#f5f3ff] hover:bg-white/15"
            }`}
          >
            {zeroG ? "Zero-G: ON 🪐" : "Zero-G 🪐"}
          </button>
          <button
            type="button"
            onClick={shockwave}
            className="rounded-full border border-[#f472b6]/40 bg-[#f472b6]/15 px-3 py-1 text-[12px] font-semibold text-[#fce7f3] transition-colors hover:bg-[#f472b6]/30"
          >
            Boom ⚡
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-semibold text-[#f5f3ff] transition-colors hover:bg-white/15"
          >
            Reset ↻
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        ref={containerRef}
        onPointerDown={handleStageClick}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[260px] w-full cursor-crosshair touch-none select-none overflow-hidden sm:h-[310px]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {items.map((item) => (
          <div
            key={item.id}
            ref={(node) => {
              if (node) itemRefs.current.set(item.id, node);
              else itemRefs.current.delete(item.id);
            }}
            onPointerDown={(e) => handleItemPointerDown(item.id, e)}
            style={
              item.kind === "orb"
                ? {
                    width: item.size,
                    height: item.size,
                    backgroundColor: item.bg,
                    borderColor: item.border,
                    opacity: ready ? 1 : 0,
                  }
                : {
                    backgroundColor: item.bg,
                    color: item.text,
                    borderColor: item.border,
                    opacity: ready ? 1 : 0,
                  }
            }
            className={
              item.kind === "orb"
                ? "absolute left-0 top-0 flex cursor-grab items-center justify-center rounded-full border text-[22px] shadow-[0_10px_24px_rgba(0,0,0,0.5),inset_0_2px_6px_rgba(255,255,255,0.28)] active:cursor-grabbing will-change-transform"
                : "absolute left-0 top-0 cursor-grab rounded-full border px-4 py-2 text-[13px] font-bold tracking-[-0.01em] shadow-[0_10px_24px_rgba(0,0,0,0.45)] active:cursor-grabbing sm:px-5 sm:py-2.5 sm:text-[15px] will-change-transform"
            }
          >
            {item.kind === "orb" ? item.emoji : item.label}
          </div>
        ))}
      </div>
    </section>
  );
}
