import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const CURSORS = [
  { name: "Cursor 1", src: "/assets/healthease-cursor-1.png", w: 48, h: 48 },
  { name: "Cursor 2", src: "/assets/healthease-cursor-2.png", w: 48, h: 48 },
  { name: "Cursor 3", src: "/assets/healthease-cursor-3.png", w: 48, h: 48 },
] as const;

const SWITCH_INTERVAL_MS = 1600;

/** Custom cursor for the HealthEase page that switches between the 3 cursor icons. */
export default function HealthEaseCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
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
      <div className="relative -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_16px_rgba(23,37,84,0.28)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current.name}
            src={current.src}
            alt=""
            width={current.w}
            height={current.h}
            initial={{ opacity: 0, scale: 0.72, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.72, rotate: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="block select-none"
          />
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
