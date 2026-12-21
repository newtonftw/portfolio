import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** Custom cursor for the Format clothing brand page displaying the FORMAT logo. */
export default function FormatCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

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

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0, transition: "opacity .15s" }}
    >
      <div className="flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
        <motion.svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, ease: "linear", repeat: Infinity }}
          className="drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)]"
        >
          <path
            d="M8 3.5L4 6L2 9.5L5.5 11.2L7 8.5V20.5H17V8.5L18.5 11.2L22 9.5L20 6L16 3.5C15.2 4.9 13.7 5.8 12 5.8C10.3 5.8 8.8 4.9 8 3.5Z"
            fill="#ffffff"
          />
        </motion.svg>
        <img
          src="/assets/format-logo.png"
          alt=""
          className="w-[88px] h-auto select-none mix-blend-screen drop-shadow-[0_4px_12px_rgba(255,255,255,0.22)]"
        />
      </div>
    </motion.div>
  );
}
