import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

// The three Local Grocer brand assets, shown at their natural proportions.
const CURSORS = [
  { name: "Badge", src: "/assets/localgrocer/brand-badge.png", w: 132, h: 36 },
  { name: "App icon", src: "/assets/localgrocer/app-icon.png", w: 56, h: 56 },
  { name: "Logo", src: "/assets/localgrocer/logo-stacked.png", w: 90, h: 56 },
] as const;

const SWITCH_INTERVAL_MS = 1600;

/** Custom cursor for the Local Grocer page that switches between the brand images. */
export default function LocalGrocerCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Only for devices with a real mouse.
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const onMq = () => setEnabled(mq.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const click = () => setIndex((prev) => (prev + 1) % CURSORS.length);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", click);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", click);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % CURSORS.length);
    }, SWITCH_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [enabled, prefersReducedMotion]);

  if (!enabled) return null;

  const current = CURSORS[index];

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0, transition: "opacity .15s" }}
    >
      <div className="relative -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_16px_rgba(18,63,45,0.28)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current.name}
            src={current.src}
            alt=""
            width={current.w}
            height={current.h}
            draggable={false}
            className="block max-w-none select-none object-contain"
            style={{ width: current.w, height: current.h }}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.7, rotate: -8 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.7, rotate: 8 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
