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
const BIG_SCALE = 1.75;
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

export default function FigmaOrbit() {
  const reduceMotion = useReducedMotion();
  // Index of the logo that is currently enlarged; the previous one shrinks back.
  const [big, setBig] = useState<number | null>(null);
  const [stars, setStars] = useState<FallingStar[]>([]);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetsRef = useRef<RectBox[]>([]);
  const nextStarId = useRef(0);

  useEffect(() => {
    if (reduceMotion) return;
    const pick = () =>
      setBig((prev) => {
        let next = Math.floor(Math.random() * LOGOS.length);
        if (LOGOS.length > 1) {
          while (next === prev) next = Math.floor(Math.random() * LOGOS.length);
        }
        return next;
      });
    pick();
    const id = window.setInterval(pick, GROW_EVERY_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  // Drop tiny stars from the expanding logo itself.
  useEffect(() => {
    if (reduceMotion || big === null) return;
    const el = logoRefs.current[big];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const burst: FallingStar[] = Array.from({ length: 8 }, (_, i) => ({
      id: nextStarId.current++,
      x: cx + (Math.random() - 0.5) * 28,
      y: cy + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 1.0 + Math.random() * 1.3,
      size: 3 + Math.floor(Math.random() * 4),
      color: STAR_COLORS[i % STAR_COLORS.length],
      rotation: Math.random() * 360,
      cooldown: 0,
    }));

    setStars((prev) => [...prev.slice(-60), ...burst]);
  }, [big, reduceMotion]);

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

      {LOGOS.map((logo, i) => (
        <div
          key={logo.name}
          ref={(el) => {
            logoRefs.current[i] = el;
          }}
          aria-hidden="true"
          className={`figma-orbit pointer-events-none absolute left-0 top-0 ${big === i ? "z-30" : "z-20"}`}
          data-logo={logo.name}
          style={{ animationDelay: logo.delay }}
        >
          <div
            style={{
              transform: `scale(${big === i ? BIG_SCALE : 1})`,
              transition: "transform 0.6s cubic-bezier(0.34, 1.4, 0.5, 1)",
            }}
          >
            <div
              className="figma-orbit-badge flex size-[34px] items-center justify-center rounded-full border border-[#e2dbee] bg-white shadow-[0_8px_22px_-6px_rgba(92,50,166,0.45)] sm:size-[46px]"
              style={{ animationDelay: logo.delay }}
            >
              <img
                src={logo.src}
                alt=""
                width={24}
                height={24}
                draggable={false}
                className="block size-[18px] select-none object-contain sm:size-[26px]"
              />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
