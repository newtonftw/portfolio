import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Tool logos that travel around the edge of their (relatively positioned) parent —
 * used on the home page around the introduction card. Figma leads and the rest
 * follow a little behind on the same path. One random logo at a time grows
 * larger while the previous one shrinks back, dropping tiny stars that drift
 * down the page.
 * Decorative only: hidden from assistive tech and ignores the pointer.
 */
const LOGOS = [
  { name: "figma", src: "/assets/logos/figma.svg", delay: "-12.0s" },
  { name: "notion", src: "/assets/logos/notion.svg", delay: "-10.8s" },
  { name: "claude", src: "/assets/logos/claude.svg", delay: "-9.6s" },
  { name: "chatgpt", src: "/assets/logos/chatgpt.svg", delay: "-8.4s" },
  { name: "gemini", src: "/assets/logos/gemini.svg", delay: "-7.2s" },
  { name: "behance", src: "/assets/logos/behance.svg", delay: "-6.0s" },
  { name: "github", src: "/assets/logos/github.svg", delay: "-4.8s" },
  { name: "vscode", src: "/assets/logos/vscode.svg", delay: "-3.6s" },
  { name: "lovable", src: "/assets/logos/lovable.ico", delay: "-2.4s" },
  { name: "antigravity", src: "/assets/logos/antigravity.ico", delay: "-1.2s" },
  { name: "mobbin", src: "/assets/logos/mobbin.png", delay: "0s" },
  { name: "indesign", src: "/assets/logos/indesign.svg", delay: "1.2s" },
] as const;

const GROW_EVERY_MS = 1800;
const BIG_SCALE = 1.5;
const STAR_COLORS = ["#5c32a6", "#8b5cf6", "#a78bfa", "#c4b5fd"] as const;

type FallingStar = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  cooldown: number;
};

type RectBox = { left: number; right: number; top: number; bottom: number };

type FigmaOrbitProps = {
  /** Optional subset of logo indices to orbit around this container. */
  indices?: ReadonlyArray<number>;
  /** Optional interval between logo pop bursts. */
  growEveryMs?: number;
};

type OrbitEntry = {
  el: HTMLDivElement;
  instanceId: number;
  onCollide: (x: number, y: number) => void;
  lastHit: number;
};

const ORBIT_REGISTRY = new Set<OrbitEntry>();
let nextOrbitInstanceId = 0;

function pointOnPerimeter(t: number, w: number, h: number, r: number) {
  const cr = Math.min(r, w / 2, h / 2);
  const straightW = Math.max(0, w - 2 * cr);
  const straightH = Math.max(0, h - 2 * cr);
  const arcLen = (Math.PI / 2) * cr;
  const total = 2 * straightW + 2 * straightH + 4 * arcLen;
  if (total <= 0) return { x: 0, y: 0 };

  let d = ((t % 1) + 1) % 1;
  d *= total;

  // Top edge (left -> right)
  if (d < straightW) return { x: cr + d, y: 0 };
  d -= straightW;
  // Top-right corner
  if (d < arcLen) {
    const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
    return { x: w - cr + Math.cos(a) * cr, y: cr + Math.sin(a) * cr };
  }
  d -= arcLen;
  // Right edge (top -> bottom)
  if (d < straightH) return { x: w, y: cr + d };
  d -= straightH;
  // Bottom-right corner
  if (d < arcLen) {
    const a = (d / arcLen) * (Math.PI / 2);
    return { x: w - cr + Math.cos(a) * cr, y: h - cr + Math.sin(a) * cr };
  }
  d -= arcLen;
  // Bottom edge (right -> left)
  if (d < straightW) return { x: w - cr - d, y: h };
  d -= straightW;
  // Bottom-left corner
  if (d < arcLen) {
    const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
    return { x: cr + Math.cos(a) * cr, y: h - cr + Math.sin(a) * cr };
  }
  d -= arcLen;
  // Left edge (bottom -> top)
  if (d < straightH) return { x: 0, y: h - cr - d };
  d -= straightH;
  // Top-left corner
  const a = Math.PI + (d / arcLen) * (Math.PI / 2);
  return { x: cr + Math.cos(a) * cr, y: cr + Math.sin(a) * cr };
}

export default function FigmaOrbit({ indices, growEveryMs = GROW_EVERY_MS }: FigmaOrbitProps) {
  const logos = indices ? indices.map((idx) => LOGOS[idx]).filter(Boolean) : LOGOS;
  const reduceMotion = useReducedMotion();
  // Index of the logo that is currently enlarged; the previous one shrinks back.
  const [big, setBig] = useState<number | null>(null);
  const [stars, setStars] = useState<FallingStar[]>([]);
  const instanceIdRef = useRef<number>(nextOrbitInstanceId++);
  const anchorRef = useRef<HTMLDivElement>(null);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressListRef = useRef<number[]>([]);
  const dirListRef = useRef<number[]>([]);
  if (progressListRef.current.length !== logos.length) {
    const baseProgress = instanceIdRef.current * 0.27;
    const baseDir = instanceIdRef.current % 2 === 0 ? 1 : -1;
    progressListRef.current = logos.map((_, i) => baseProgress + i / logos.length);
    dirListRef.current = logos.map((_, i) => (i % 2 === 0 ? baseDir : -baseDir));
  }
  const targetsRef = useRef<RectBox[]>([]);
  const nextStarId = useRef(0);

  const spawnStars = (cx: number, cy: number, count: number, spread = 1) => {
    const burst: FallingStar[] = Array.from({ length: count }, (_, i) => ({
      id: nextStarId.current++,
      x: cx + (Math.random() - 0.5) * 28,
      y: cy + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 1.4 * spread,
      vy: (0.8 + Math.random() * 1.5) * (spread > 1 ? -0.9 : 1),
      size: 6 + Math.floor(Math.random() * 6),
      color: STAR_COLORS[i % STAR_COLORS.length],
      rotation: Math.random() * 360,
      cooldown: 0,
    }));
    setStars((prev) => [...prev.slice(-80), ...burst]);
  };

  useEffect(() => {
    if (reduceMotion) return;
    const pick = () =>
      setBig((prev) => {
        let next = Math.floor(Math.random() * logos.length);
        if (logos.length > 1) {
          while (next === prev) next = Math.floor(Math.random() * logos.length);
        }
        return next;
      });
    pick();
    const id = window.setInterval(pick, growEveryMs);
    return () => window.clearInterval(id);
  }, [reduceMotion, logos.length, growEveryMs]);

  // Drop tiny stars from the expanding logo itself.
  useEffect(() => {
    if (reduceMotion || big === null) return;
    const el = logoRefs.current[big];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    spawnStars(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
  }, [big, reduceMotion]);

  // Smooth per-badge perimeter orbit — only colliding badges reverse direction!
  useEffect(() => {
    if (reduceMotion) return;
    let rafId = 0;
    let lastTime = performance.now();
    const speed = 1 / 14; // full lap every ~14s

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const parent = anchorRef.current?.parentElement;
      if (parent) {
        const w = parent.offsetWidth;
        const h = parent.offsetHeight;
        const count = logos.length;
        for (let i = 0; i < count; i++) {
          progressListRef.current[i] += dirListRef.current[i] * dt * speed;
          const el = logoRefs.current[i];
          if (!el) continue;
          const pt = pointOnPerimeter(progressListRef.current[i], w, h, 28);
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reduceMotion, logos.length]);

  // Register badges and detect collisions with badges from other intro orbits.
  useEffect(() => {
    if (reduceMotion) return;
    const id = instanceIdRef.current;
    const entries: OrbitEntry[] = [];

    logoRefs.current.forEach((el, idx) => {
      if (!el) return;
      const entry: OrbitEntry = {
        el,
        instanceId: id,
        lastHit: 0,
        onCollide: (cx, cy) => {
          dirListRef.current[idx] *= -1;
          progressListRef.current[idx] += dirListRef.current[idx] * 0.009;
          spawnStars(cx, cy, 18, 1.9);
        },
      };
      ORBIT_REGISTRY.add(entry);
      entries.push(entry);
    });

    const interval = window.setInterval(() => {
      const now = performance.now();
      for (const a of entries) {
        if (now - a.lastHit < 600) continue;
        const ra = a.el.getBoundingClientRect();
        if (ra.width === 0 || ra.height === 0) continue;
        const ax = ra.left + ra.width / 2;
        const ay = ra.top + ra.height / 2;

        for (const b of ORBIT_REGISTRY) {
          if (b.el === a.el || now - b.lastHit < 600) continue;
          const rb = b.el.getBoundingClientRect();
          if (rb.width === 0 || rb.height === 0) continue;
          const bx = rb.left + rb.width / 2;
          const by = rb.top + rb.height / 2;

          const dist = Math.hypot(ax - bx, ay - by);
          const minDist = (ra.width + rb.width) * 0.52;
          if (dist < minDist) {
            a.lastHit = now;
            b.lastHit = now;
            const mx = (ax + bx) / 2;
            const my = (ay + by) / 2;
            a.onCollide(mx, my);
            b.onCollide(mx, my);
            break;
          }
        }
      }
    }, 60);

    return () => {
      window.clearInterval(interval);
      entries.forEach((e) => ORBIT_REGISTRY.delete(e));
    };
  }, [reduceMotion, logos.length]);

  // Keep stars moving down the page, bouncing off words and images.
  useEffect(() => {
    if (reduceMotion || stars.length === 0) return;

    const refreshTargets = () => {
      const els = document.querySelectorAll("main h1, main h2, main h3, main p, main img");
      const boxes: RectBox[] = [];
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) {
          boxes.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
        }
      });
      targetsRef.current = boxes;
    };

    refreshTargets();
    window.addEventListener("scroll", refreshTargets, { passive: true });
    window.addEventListener("resize", refreshTargets, { passive: true });

    let rafId = 0;
    const step = () => {
      const limit = window.innerHeight + 24;
      const boxes = targetsRef.current;

      setStars((prev) =>
        prev
          .map((s) => {
            let vx = s.vx;
            let vy = Math.min(s.vy + 0.035, 3.2);
            const nx = s.x + vx;
            let ny = s.y + vy;
            let cooldown = Math.max(0, s.cooldown - 1);

            if (cooldown === 0 && vy > 0) {
              for (let i = 0; i < boxes.length; i++) {
                const b = boxes[i];
                if (nx >= b.left && nx <= b.right && ny >= b.top && ny <= b.top + 18) {
                  vy = -Math.max(1.2, Math.abs(vy) * 0.65);
                  vx += (Math.random() - 0.5) * 1.4;
                  ny = b.top - 2;
                  cooldown = 14;
                  break;
                }
              }
            }

            return {
              ...s,
              x: nx,
              y: ny,
              vx,
              vy,
              cooldown,
              rotation: s.rotation + 1.4 + Math.abs(vx) * 2,
            };
          })
          .filter((s) => s.y < limit),
      );
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", refreshTargets);
      window.removeEventListener("resize", refreshTargets);
    };
  }, [reduceMotion, stars.length]);

  return (
    <>
      <div ref={anchorRef} aria-hidden="true" className="hidden" />
      {stars.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
        >
          {stars.map((s) => (
            <svg
              key={s.id}
              width={s.size}
              height={s.size}
              viewBox="0 0 16 16"
              fill={s.color}
              className="absolute left-0 top-0 opacity-85"
              style={{
                transform: `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rotation}deg)`,
              }}
            >
              <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
            </svg>
          ))}
        </div>
      )}

      {logos.map((logo, i) => (
        <div
          key={logo.name}
          ref={(el) => {
            logoRefs.current[i] = el;
          }}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 will-change-transform ${big === i ? "z-30" : "z-20"}`}
          data-logo={logo.name}
        >
          <div
            style={{
              transform: `scale(${big === i ? BIG_SCALE : 1})`,
              transition: "transform 0.6s cubic-bezier(0.34, 1.4, 0.5, 1)",
            }}
          >
            <div
              className="flex size-[26px] items-center justify-center rounded-full border border-[#e2dbee] bg-white shadow-[0_6px_16px_-4px_rgba(92,50,166,0.45)] sm:size-[34px]"
            >
              <img
                src={logo.src}
                alt=""
                width={18}
                height={18}
                draggable={false}
                className="block size-[14px] select-none object-contain sm:size-[18px]"
              />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
