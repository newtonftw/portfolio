import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Tool logos that travel around the edge of their (relatively positioned) parent —
 * used on the home page around the introduction card. Figma leads and the rest
 * follow a little behind on the same path. One random logo at a time grows
 * larger while the previous one shrinks back.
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
] as const;

const GROW_EVERY_MS = 1800;
const BIG_SCALE = 1.75;

export default function FigmaOrbit() {
  const reduceMotion = useReducedMotion();
  // Index of the logo that is currently enlarged; the previous one shrinks back.
  const [big, setBig] = useState<number | null>(null);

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

  return (
    <>
      {LOGOS.map((logo, i) => (
        <div
          key={logo.name}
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
