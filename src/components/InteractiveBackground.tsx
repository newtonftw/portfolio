import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Interactive ambient background on the home page that shifts its radial glow
 * position and color hue smoothly as the cursor moves across the viewport.
 */
export default function InteractiveBackground() {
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
  const hue = useTransform(x, [0, 50, 100], [262, 235, 305]);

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
      const glow = [
        // lead glow: follows the cursor, hue shifts violet -> indigo -> rose
        `radial-gradient(680px circle at ${x.get()}% ${y.get()}%, hsla(${h}, 78%, 76%, 0.42), hsla(${h}, 70%, 88%, 0.16) 45%, transparent 75%)`,
        // rose: trails the cursor, offset to the lower right
        `radial-gradient(560px circle at ${Math.min(x2.get() + 18, 100)}% ${Math.min(y2.get() + 14, 100)}%, hsla(335, 85%, 82%, 0.34), hsla(335, 80%, 90%, 0.12) 50%, transparent 75%)`,
        // peach: trails slower, mirrored on the horizontal axis
        `radial-gradient(520px circle at ${100 - x3.get()}% ${Math.min(y3.get() + 22, 100)}%, hsla(28, 95%, 80%, 0.30), hsla(28, 90%, 90%, 0.10) 50%, transparent 75%)`,
        // teal: slowest, opposite corner — a cool accent
        `radial-gradient(600px circle at ${100 - x2.get()}% ${100 - y3.get()}%, hsla(172, 65%, 74%, 0.24), hsla(172, 60%, 88%, 0.08) 50%, transparent 75%)`,
      ].join(", ");
      root.style.setProperty("--bg-glow", glow);
      root.style.setProperty("--bg-hue", `${h}`);
    };
    write();
    root.dataset.liveBg = "1";
    const unsubs = [x, y, x2, y2, x3, y3, hue].map((v) => v.on("change", write));
    return () => {
      unsubs.forEach((u) => u());
      delete root.dataset.liveBg;
      ["--bg-glow", "--bg-hue"].forEach((v) => root.style.removeProperty(v));
    };
  }, [enabled, prefersReducedMotion, x, y, x2, y2, x3, y3, hue]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ backgroundImage: "var(--bg-glow)" }}
    />
  );
}
