import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const DOTS = ["#ff5c8a", "#ffb020", "#34d399", "#38bdf8", "#8b5cf6", "#f472b6"];
const RADIUS = 62; // px from the logo centre

/** Flex logo that follows the mouse, with tiny coloured dots orbiting it. */
export default function FlexCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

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
      {/* centre the logo on the pointer */}
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        <img
          src="/assets/flex-logo.png"
          alt=""
          width={96}
          className="block h-auto w-[96px] select-none"
          draggable={false}
        />
        <div className="flex-orbit absolute left-1/2 top-1/2 size-0">
          {DOTS.map((color, i) => (
            <span
              key={color}
              className="absolute block size-[6px] rounded-full"
              style={{
                background: color,
                boxShadow: `0 0 6px ${color}`,
                transform: `rotate(${(360 / DOTS.length) * i}deg) translateX(${RADIUS}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
