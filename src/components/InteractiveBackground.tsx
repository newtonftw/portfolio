import { useEffect, useState } from "react";
import {
  motion,
  useMotionTemplate,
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

  // Shift hue smoothly across lavender -> indigo -> rose as the cursor moves.
  const hue = useTransform(x, [0, 50, 100], [262, 235, 305]);

  const background = useMotionTemplate`radial-gradient(680px circle at ${x}% ${y}%, hsla(${hue}, 78%, 76%, 0.42), hsla(${hue}, 70%, 88%, 0.16) 45%, transparent 75%)`;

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

  // Publish the live glow position/hue as CSS variables so the nav bar can
  // paint the exact same colour as the background behind it (see .site-nav-bg).
  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;
    const root = document.documentElement;
    const write = () => {
      root.style.setProperty("--bg-x", `${x.get()}%`);
      root.style.setProperty("--bg-y", `${y.get()}%`);
      root.style.setProperty("--bg-hue", `${hue.get()}`);
    };
    write();
    root.dataset.liveBg = "1";
    const unsubs = [x.on("change", write), y.on("change", write), hue.on("change", write)];
    return () => {
      unsubs.forEach((u) => u());
      delete root.dataset.liveBg;
      ["--bg-x", "--bg-y", "--bg-hue"].forEach((v) => root.style.removeProperty(v));
    };
  }, [enabled, prefersReducedMotion, x, y, hue]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background }}
    />
  );
}
