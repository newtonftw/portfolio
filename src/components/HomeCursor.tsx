import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const LOGOS = [
  { name: "Figma", src: "/assets/logos/figma.svg" },
  { name: "Notion", src: "/assets/logos/notion.svg" },
  { name: "Mobbin", src: "/assets/logos/mobbin.png" },
  { name: "Antigravity", src: "/assets/logos/antigravity.ico" },
  { name: "Claude", src: "/assets/logos/claude.svg" },
  { name: "Lovable", src: "/assets/logos/lovable.ico" },
  { name: "Gemini", src: "/assets/logos/gemini.svg" },
  { name: "ChatGPT", src: "/assets/logos/chatgpt.svg" },
  { name: "Behance", src: "/assets/logos/behance.svg" },
  { name: "VS Code", src: "/assets/logos/vscode.svg" },
  { name: "GitHub", src: "/assets/logos/github.svg" },
  { name: "InDesign", src: "/assets/logos/indesign.svg" },
] as const;

const SWITCH_INTERVAL_MS = 1600;

/** Custom cursor on the home page that cycles through design & AI tool logos. */
export default function HomeCursor() {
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
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest("#experience")) {
        setVisible(false);
        return;
      }
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const click = () => setIndex((prev) => (prev + 1) % LOGOS.length);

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
      setIndex((prev) => (prev + 1) % LOGOS.length);
    }, SWITCH_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [enabled, prefersReducedMotion]);

  if (!enabled) return null;

  const current = LOGOS[index];

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{
        x: sx,
        y: sy,
        opacity: visible ? 1 : 0,
        transition: "opacity .15s",
      }}
    >
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        {/* Three tiny stars staying above and outside the white border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[14px] left-1/2 flex -translate-x-1/2 items-end gap-[3px]"
        >
          <svg
            width="7"
            height="7"
            viewBox="0 0 16 16"
            fill="#8b5cf6"
            className="translate-y-[2px]"
          >
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
          <svg
            width="10"
            height="10"
            viewBox="0 0 16 16"
            fill="#5c32a6"
            className="-translate-y-[1px]"
          >
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
          <svg
            width="7"
            height="7"
            viewBox="0 0 16 16"
            fill="#a78bfa"
            className="translate-y-[2px]"
          >
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
        </div>

        <div className="flex size-[46px] items-center justify-center rounded-full border border-[#e2dbee] bg-white/95 shadow-[0_10px_28px_-6px_rgba(32,24,45,0.28)] backdrop-blur-sm">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={current.name}
              src={current.src}
              alt=""
              width={26}
              height={26}
              draggable={false}
              className="block size-[26px] select-none object-contain"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.65, rotate: -10 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.65, rotate: 10 }
              }
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
