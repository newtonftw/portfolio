import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

type Pos = { x: number; y: number; x2: number; y2: number; x3: number; y3: number; h: number };

type Palette = {
  /** Lead-glow hue at the left / middle / right of the viewport. */
  hue: [number, number, number];
  /** Nav bar base colour painted under the glow. */
  navBase: string;
  navBorder: (h: number) => string;
  layers: (p: Pos) => string[];
};

const clamp = (n: number) => Math.min(n, 100);

export const PALETTES = {
  // Home page: deep obsidian with violet, rose, peach and teal ambient glows.
  portfolio: {
    hue: [262, 235, 305],
    navBase: "rgb(11 9 18 / 0.88)",
    navBorder: (h) => `hsla(${h}, 35%, 28%, 0.7)`,
    layers: (p) => [
      `radial-gradient(680px circle at ${p.x}% ${p.y}%, hsla(${p.h}, 78%, 56%, 0.24), hsla(${p.h}, 70%, 40%, 0.08) 45%, transparent 75%)`,
      `radial-gradient(560px circle at ${clamp(p.x2 + 18)}% ${clamp(p.y2 + 14)}%, hsla(335, 85%, 60%, 0.18), hsla(335, 80%, 45%, 0.06) 50%, transparent 75%)`,
      `radial-gradient(520px circle at ${100 - p.x3}% ${clamp(p.y3 + 22)}%, hsla(28, 95%, 60%, 0.14), hsla(28, 90%, 45%, 0.05) 50%, transparent 75%)`,
      `radial-gradient(600px circle at ${100 - p.x2}% ${100 - p.y3}%, hsla(172, 65%, 52%, 0.14), hsla(172, 60%, 40%, 0.05) 50%, transparent 75%)`,
    ],
  },
  // Flex page: the product's blues with cool slate and cyan accents.
  flex: {
    hue: [205, 218, 238],
    navBase: "rgb(247 247 247 / 0.9)",
    navBorder: (h) => `hsla(${h}, 30%, 80%, 0.7)`,
    layers: (p) => [
      `radial-gradient(680px circle at ${p.x}% ${p.y}%, hsla(${p.h}, 90%, 70%, 0.38), hsla(${p.h}, 85%, 86%, 0.14) 45%, transparent 75%)`,
      `radial-gradient(560px circle at ${clamp(p.x2 + 18)}% ${clamp(p.y2 + 14)}%, hsla(200, 90%, 78%, 0.32), hsla(200, 85%, 90%, 0.10) 50%, transparent 75%)`,
      `radial-gradient(520px circle at ${100 - p.x3}% ${clamp(p.y3 + 22)}%, hsla(225, 22%, 68%, 0.30), hsla(225, 20%, 86%, 0.10) 50%, transparent 75%)`,
      `radial-gradient(600px circle at ${100 - p.x2}% ${100 - p.y3}%, hsla(185, 75%, 72%, 0.22), hsla(185, 70%, 88%, 0.07) 50%, transparent 75%)`,
    ],
  },
  // Local Grocer page: swirl green, leaf lime, mint and a warm butter accent.
  localgrocer: {
    hue: [150, 125, 92],
    navBase: "rgb(246 249 244 / 0.9)",
    navBorder: (h) => `hsla(${h}, 25%, 80%, 0.7)`,
    layers: (p) => [
      `radial-gradient(680px circle at ${p.x}% ${p.y}%, hsla(${p.h}, 60%, 60%, 0.34), hsla(${p.h}, 55%, 82%, 0.14) 45%, transparent 75%)`,
      `radial-gradient(560px circle at ${clamp(p.x2 + 18)}% ${clamp(p.y2 + 14)}%, hsla(84, 58%, 62%, 0.30), hsla(84, 55%, 84%, 0.10) 50%, transparent 75%)`,
      `radial-gradient(520px circle at ${100 - p.x3}% ${clamp(p.y3 + 22)}%, hsla(52, 85%, 76%, 0.28), hsla(52, 80%, 88%, 0.10) 50%, transparent 75%)`,
      `radial-gradient(600px circle at ${100 - p.x2}% ${100 - p.y3}%, hsla(165, 55%, 74%, 0.26), hsla(165, 50%, 88%, 0.08) 50%, transparent 75%)`,
    ],
  },
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof PALETTES;

/**
 * Interactive ambient background on the home page that shifts its radial glow
 * position and color hue smoothly as the cursor moves across the viewport.
 */
export default function InteractiveBackground({ palette = "portfolio" }: { palette?: PaletteName }) {
  const pal: Palette = PALETTES[palette];
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(50);
  const rawY = useMotionValue(35);
  const x = useSpring(rawX, { stiffness: 120, damping: 28, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 120, damping: 28, mass: 0.6 });

  // Trailing springs so the extra colours drift behind the cursor at different speeds.
  const x2 = useSpring(rawX, { stiffness: 45, damping: 22, mass: 1 });
  const y2 = useSpring(rawY, { stiffness: 45, damping: 22, mass: 1 });
  const x3 = useSpring(rawX, { stiffness: 22, damping: 20, mass: 1.2 });
  const y3 = useSpring(rawY, { stiffness: 22, damping: 20, mass: 1.2 });

  // Lead glow shifts lavender -> indigo -> rose as the cursor moves across the page.
  const hue = useTransform(x, [0, 50, 100], pal.hue);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const onMq = () => setEnabled(mq.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;
    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 100);
      rawY.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, prefersReducedMotion, rawX, rawY]);

  // Build one multi-colour glow (same palette as the home page: violet/lavender,
  // rose, peach and teal from the Contact gradient) and publish it as CSS variables.
  // The page background AND the nav bar both paint --bg-glow, so they always match.
  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;
    const root = document.documentElement;
    const write = () => {
      const h = hue.get();
      const glow = pal
        .layers({ x: x.get(), y: y.get(), x2: x2.get(), y2: y2.get(), x3: x3.get(), y3: y3.get(), h })
        .join(", ");
      root.style.setProperty("--bg-glow", glow);
      root.style.setProperty("--bg-hue", `${h}`);
      root.style.setProperty("--bg-nav-base", pal.navBase);
      root.style.setProperty("--bg-nav-border", pal.navBorder(h));
    };
    write();
    root.dataset.liveBg = "1";
    const unsubs = [x, y, x2, y2, x3, y3, hue].map((v) => v.on("change", write));
    return () => {
      unsubs.forEach((u) => u());
      delete root.dataset.liveBg;
      ["--bg-glow", "--bg-hue", "--bg-nav-base", "--bg-nav-border"].forEach((v) => root.style.removeProperty(v));
    };
  }, [enabled, prefersReducedMotion, x, y, x2, y2, x3, y3, hue, pal]);

  if (!enabled || prefersReducedMotion) {
    // Provide a rich, GPU-friendly static ambient glow on mobile/touch & reduced motion.
    const staticGlow = pal
      .layers({ x: 25, y: 18, x2: 65, y2: 35, x3: 40, y3: 62, h: pal.hue[0] })
      .join(", ");
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ backgroundImage: staticGlow }}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ backgroundImage: "var(--bg-glow)" }}
    />
  );
}
