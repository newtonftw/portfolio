import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const SECTION_EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

type WorkCard = {
  id: string;
  num: string;
  category: string;
  title: string;
  desc: string;
  href: string;
  surface: "white" | "soft" | "dark";
  layout: "top-copy" | "bottom-copy" | "center-dark";
  accent: string;
  image?: string;
  hoverGif?: string;
  logo?: string;
  titleLogo?: string;
  isToki?: boolean;
};

const WORK_CARDS: ReadonlyArray<WorkCard> = [
  {
    id: "flex",
    num: "01",
    category: "SAAS DASHBOARD",
    title: "Flex",
    desc: "A workflow automation dashboard designed to monitor runs, manage AI spend, and keep lean teams in control.",
    href: "/flex/",
    surface: "white",
    layout: "bottom-copy",
    accent: "#145aaf",
    image: "/assets/f4cc309d460c7531.png",
    hoverGif: "/assets/flex-cover.gif",
    titleLogo: "/assets/flex-logo.png",
  },
  {
    id: "local-grocer",
    num: "02",
    category: "GROCERY APP",
    title: "Local Grocer",
    desc: "A neighborhood grocery delivery app built around fast browsing, local shops, and everyday staples.",
    href: "/localgrocer/",
    surface: "soft",
    layout: "top-copy",
    accent: "#217a4b",
    image: "/assets/391bbf2d4dd807e4.png",
    hoverGif: "/assets/local-grocer-slide-2.gif",
    titleLogo: "/assets/localgrocer/brand-badge.png",
  },
  {
    id: "first-show",
    num: "03",
    category: "ENTERTAINMENT",
    title: "First Show",
    desc: "A moviegoing app for discovering films, comparing showtimes, and booking seats with precision.",
    href: "/firstshow/",
    surface: "dark",
    layout: "center-dark",
    accent: "#4ade5a",
    logo: "/assets/firstshow-selected-logo.png",
  },
  {
    id: "healthease",
    num: "04",
    category: "HEALTHCARE",
    title: "HealthEase",
    desc: "A calm healthcare experience focused on finding care quickly and managing appointments effortlessly.",
    href: "/healthease/",
    surface: "soft",
    layout: "top-copy",
    accent: "#3f6ac2",
    image: "/assets/814d31caf332c4e3.png",
    titleLogo: "/assets/healthease-logo.png",
  },
  {
    id: "toki-moki",
    num: "05",
    category: "AI WORKSPACE",
    title: "Toki Moki",
    desc: "Project Chat, a project-first AI workspace, paired with the live guide running across this site.",
    href: "/tokimoki/",
    surface: "dark",
    layout: "center-dark",
    accent: "#c084fc",
    isToki: true,
  },
  {
    id: "format",
    num: "06",
    category: "CLOTHING BRAND",
    title: "Format",
    desc: "An independent streetwear label validated offline with ~45 units sold and a cash-positive exit.",
    href: "/format/",
    surface: "dark",
    layout: "bottom-copy",
    accent: "#ff6b1a",
    logo: "/assets/format-logo.png",
  },
  {
    id: "eatin",
    num: "07",
    category: "POINT OF SALE",
    title: "EatIn",
    desc: "A restaurant point-of-sale experience designed to keep table service, ordering, and billing fast and effortless.",
    href: "/eatin/",
    surface: "dark",
    layout: "center-dark",
    accent: "#e59a2e",
    logo: "/assets/eatin-logo.png",
  },
];

const FIRST_SHOW_BUBBLES: ReadonlyArray<{
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  riseY: number;
}> = [
  { id: 0, left: "14%", size: 22, duration: 2.1, delay: 0.0, driftX: 12, riseY: -260 },
  { id: 1, left: "30%", size: 34, duration: 2.5, delay: 0.35, driftX: -14, riseY: -330 },
  { id: 2, left: "48%", size: 18, duration: 1.9, delay: 0.7, driftX: 10, riseY: -240 },
  { id: 3, left: "66%", size: 28, duration: 2.3, delay: 0.2, driftX: -10, riseY: -310 },
  { id: 4, left: "82%", size: 24, duration: 2.2, delay: 0.55, driftX: -16, riseY: -280 },
  { id: 5, left: "22%", size: 16, duration: 2.0, delay: 1.05, driftX: 15, riseY: -220 },
  { id: 6, left: "56%", size: 30, duration: 2.6, delay: 1.25, driftX: 8, riseY: -350 },
  { id: 7, left: "74%", size: 20, duration: 2.1, delay: 0.9, driftX: 12, riseY: -270 },
];

const POP_ANGLES = [0, 60, 120, 180, 240, 300];

function FirstShowBubbles({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {FIRST_SHOW_BUBBLES.map((b) => (
            <motion.div
              key={b.id}
              className="absolute bottom-[-28px]"
              style={{ left: b.left, width: b.size, height: b.size }}
              initial={{ y: 0, x: 0, opacity: 0 }}
              animate={{
                y: [0, b.riseY * 0.65, b.riseY, b.riseY - 10],
                x: [0, b.driftX, b.driftX * 0.4, b.driftX * 0.6],
                opacity: [0, 0.95, 0.95, 0],
              }}
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                repeatDelay: 0.15,
                times: [0, 0.6, 0.86, 1],
                ease: "easeOut",
              }}
            >
              {/* Glowing green bubble body */}
              <motion.span
                className="block h-full w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 32% 30%, rgba(187,247,208,0.85) 0%, rgba(74,222,90,0.42) 38%, rgba(34,197,94,0.16) 72%, rgba(74,222,90,0.45) 100%)",
                  border: "1px solid rgba(134,239,172,0.7)",
                  boxShadow:
                    "0 0 14px rgba(74,222,90,0.45), inset 0 0 8px rgba(187,247,208,0.35)",
                }}
                animate={{
                  scale: [0.55, 0.95, 1.15, 1.55],
                  opacity: [0.6, 1, 1, 0],
                }}
                transition={{
                  duration: b.duration,
                  delay: b.delay,
                  repeat: Infinity,
                  repeatDelay: 0.15,
                  times: [0, 0.6, 0.85, 1],
                  ease: "easeOut",
                }}
              />

              {/* Pop burst ring */}
              <motion.span
                className="absolute inset-0 rounded-full border border-[#86efac]"
                animate={{
                  scale: [0.8, 0.8, 1.2, 2.0],
                  opacity: [0, 0, 0.85, 0],
                }}
                transition={{
                  duration: b.duration,
                  delay: b.delay,
                  repeat: Infinity,
                  repeatDelay: 0.15,
                  times: [0, 0.82, 0.88, 1],
                  ease: "easeOut",
                }}
              />

              {/* Tiny pop droplets */}
              {POP_ANGLES.map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const dist = b.size * 0.95;
                return (
                  <motion.span
                    key={deg}
                    className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#86efac]"
                    animate={{
                      x: [0, 0, Math.cos(rad) * dist * 0.7, Math.cos(rad) * dist],
                      y: [0, 0, Math.sin(rad) * dist * 0.7, Math.sin(rad) * dist],
                      scale: [0, 0, 1, 0],
                      opacity: [0, 0, 0.9, 0],
                    }}
                    transition={{
                      duration: b.duration,
                      delay: b.delay,
                      repeat: Infinity,
                      repeatDelay: 0.15,
                      times: [0, 0.84, 0.91, 1],
                      ease: "easeOut",
                    }}
                  />
                );
              })}
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const FORMAT_TSHIRTS: ReadonlyArray<{
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  direction: 1 | -1;
  color: string;
  bobY: number;
}> = [
  { id: 0, left: "8%", top: "14%", size: 30, duration: 4.6, delay: 0.0, direction: 1, color: "#ff6b1a", bobY: -10 },
  { id: 1, left: "78%", top: "12%", size: 26, duration: 3.9, delay: 0.12, direction: -1, color: "#ffffff", bobY: 10 },
  { id: 2, left: "16%", top: "52%", size: 36, duration: 5.2, delay: 0.08, direction: -1, color: "#ffffff", bobY: -12 },
  { id: 3, left: "82%", top: "48%", size: 32, duration: 4.3, delay: 0.18, direction: 1, color: "#ff6b1a", bobY: -8 },
  { id: 4, left: "50%", top: "10%", size: 22, duration: 3.6, delay: 0.22, direction: 1, color: "#ff6b1a", bobY: 8 },
  { id: 5, left: "6%", top: "78%", size: 24, duration: 4.8, delay: 0.15, direction: 1, color: "#ff6b1a", bobY: -9 },
  { id: 6, left: "74%", top: "76%", size: 28, duration: 4.1, delay: 0.25, direction: -1, color: "#ffffff", bobY: -10 },
];

const TSHIRT_PATH =
  "M8 3.5L4 6L2 9.5L5.5 11.2L7 8.5V20.5H17V8.5L18.5 11.2L22 9.5L20 6L16 3.5C15.2 4.9 13.7 5.8 12 5.8C10.3 5.8 8.8 4.9 8 3.5Z";

function FormatTshirts({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {FORMAT_TSHIRTS.map((shirt) => (
            <motion.div
              key={shirt.id}
              className="absolute"
              style={{ left: shirt.left, top: shirt.top }}
              initial={{ opacity: 0, scale: 0.4, y: 0 }}
              animate={{
                opacity: [0, 0.85, 0.85],
                scale: [0.4, 1.05, 1],
                y: [0, shirt.bobY, 0],
              }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                opacity: { duration: 0.35, delay: shirt.delay },
                scale: { duration: 0.4, delay: shirt.delay, ease: "easeOut" },
                y: {
                  duration: shirt.duration * 0.7,
                  delay: shirt.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              <motion.svg
                width={shirt.size}
                height={shirt.size}
                viewBox="0 0 24 24"
                fill="none"
                animate={{ rotate: shirt.direction * 360 }}
                transition={{
                  duration: shirt.duration,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  filter:
                    shirt.color === "#ff6b1a"
                      ? "drop-shadow(0 0 10px rgba(255,107,26,0.55))"
                      : "drop-shadow(0 0 8px rgba(255,255,255,0.35))",
                }}
              >
                <path d={TSHIRT_PATH} fill={shirt.color} />
              </motion.svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function HealthEaseCoverFaces({ active }: { active: boolean }) {
  const faces = [
    { src: "/assets/healthease-cursor-1.png", size: 78, rotate: -10, delay: 0, yOffset: 10 },
    { src: "/assets/healthease-cursor-2.png", size: 104, rotate: 0, delay: 0.15, yOffset: -8 },
    { src: "/assets/healthease-cursor-3.png", size: 78, rotate: 10, delay: 0.3, yOffset: 10 },
  ];

  return (
    <div className="flex h-[220px] w-full flex-col items-center justify-center gap-5 rounded-[16px] bg-gradient-to-b from-[#e8f0fc] to-[#d6e4fa] px-6">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        {faces.map((face, i) => (
          <motion.img
            key={face.src}
            src={face.src}
            alt=""
            draggable={false}
            style={{ width: face.size, height: face.size }}
            className="select-none object-contain drop-shadow-[0_14px_24px_rgba(63,106,194,0.3)]"
            initial={{ y: face.yOffset, rotate: face.rotate }}
            animate={
              active
                ? { y: [face.yOffset, face.yOffset - 12, face.yOffset], rotate: [face.rotate, face.rotate + (i === 1 ? 6 : -6), face.rotate] }
                : { y: face.yOffset, rotate: face.rotate }
            }
            transition={
              active
                ? { duration: 1.8, delay: face.delay, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>

      {/* Calm wellness bar below the faces */}
      <div className="h-4 w-full max-w-[260px] overflow-hidden rounded-full bg-white/80 p-1 shadow-[inset_0_1px_4px_rgba(63,106,194,0.22)]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#60a5fa] via-[#3f6ac2] to-[#38bdf8]"
          animate={active ? { width: ["35%", "95%", "60%", "100%", "35%"] } : { width: "62%" }}
          transition={
            active
              ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.4, ease: "easeOut" }
          }
        />
      </div>
    </div>
  );
}

function CornerBracket({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-5 top-5 h-2.5 w-2.5 border-r-[1.5px] border-t-[1.5px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      style={{ borderColor: color }}
    />
  );
}

/** Maayasthra-inspired sharp editorial poster grid for Selected Work. */
export default function SelectedWork() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [alwaysPlay, setAlwaysPlay] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (max-width: 1023px)");
    const sync = () => setAlwaysPlay(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id="work"
      className="flex flex-col gap-8 lg:gap-[48px]"
      data-node-id="14:2"
      data-name="Selected work"
    >
      <div className="bg-[#2a223d] h-px w-full" data-node-id="14:6" />

      <motion.div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        data-node-id="14:7"
        data-name="Section heading"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: SECTION_EASE }}
      >
        <div className="flex flex-col font-bold gap-[8px]" data-node-id="14:8">
          <h2 className="leading-[1.1] lg:leading-[70px] text-[#f5f3ff] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
            Selected work
          </h2>
        </div>
        <p className="font-medium leading-[25px] text-[#b8b0cc] text-[18px]">
          Seven case studies
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {WORK_CARDS.map((card, i) => {
          const isDark = card.surface === "dark";
          const isHovered = alwaysPlay || hoveredId === card.id;
          const tokiHovered = card.isToki && isHovered;
          const activeImg = isHovered && card.hoverGif ? card.hoverGif : card.image;
          const bgClass =
            card.surface === "white"
              ? "bg-white text-[#111111] border-black/10"
              : card.surface === "soft"
                ? "bg-[#f4f4f2] text-[#111111] border-black/10"
                : "bg-[#050505] text-white border-white/10";
          const descClass = isDark ? "text-[#a1a1aa]" : "text-[#5f5f5f]";

          return (
            <motion.div
              key={card.id}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: SECTION_EASE }}
              className={`group relative flex ${
                card.id === "eatin" ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              {/* Respective accent glow outside and behind the card on hover (desktop GPU) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 z-0 hidden rounded-[24px] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-80 md:block"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${card.accent} 0%, ${card.accent}66 40%, transparent 72%)`,
                }}
              />
              <article
                id={card.id}
                style={card.id === "eatin" ? { backgroundColor: "#151823" } : undefined}
                className={`relative z-10 flex min-h-[470px] w-full flex-col overflow-hidden rounded-[4px] border transition-all duration-300 group-hover:-translate-y-1 ${bgClass} ${
                  isDark ? "group-hover:border-white/30" : "group-hover:border-black/30"
                }`}
              >
              {/* Subtle halftone dot-matrix texture like maayasthra.com */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.28]"
                style={{
                  backgroundImage: isDark
                    ? "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)"
                    : "radial-gradient(rgba(0,0,0,0.16) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                }}
              />

              <CornerBracket color={card.accent} />
              {card.id === "first-show" && <FirstShowBubbles active={isHovered} />}
              {card.id === "format" && <FormatTshirts active={isHovered} />}

              <a
                href={card.href}
                className={`relative z-10 flex h-full p-8 ${
                  card.id === "eatin"
                    ? "flex-col items-start justify-between gap-8 sm:flex-row sm:items-center sm:p-10 lg:px-14"
                    : card.layout === "top-copy"
                      ? "flex-col justify-between"
                      : card.layout === "center-dark"
                        ? "flex-col items-center justify-between text-center"
                        : "flex-col justify-between"
                }`}
              >
                {/* Wide full-row EatIn feature layout */}
                {card.id === "eatin" && (
                  <>
                    <div className="flex max-w-[600px] flex-col gap-3">
                      <span
                        className="text-[11px] font-bold uppercase tracking-[1.6px]"
                        style={{ color: card.accent }}
                      >
                        {card.num} / {card.category}
                      </span>
                      <img
                        src={card.logo}
                        alt={card.title}
                        className="h-auto w-[190px] self-start select-none object-contain object-left sm:w-[220px]"
                      />
                      <p className={`text-[15.5px] leading-[24px] ${descClass}`}>
                        {card.desc}
                      </p>
                    </div>
                    <div className="relative flex h-[300px] w-[300px] shrink-0 items-center justify-center sm:h-[390px] sm:w-[390px]">
                      {/* Subtle amber dashed orbit ring */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#e59a2e]/25 sm:inset-5"
                      />

                      {/* 4 side dishes orbiting around the bowl (upright via counter-spin) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 animate-[spin_14s_linear_infinite] [will-change:transform] md:[animation-play-state:paused] md:group-hover:[animation-play-state:running]"
                      >
                        {[
                          { src: "/assets/eatin-orbit-1.png", pos: "left-1/2 top-0 -translate-x-1/2" },
                          { src: "/assets/eatin-orbit-2.png", pos: "right-0 top-1/2 -translate-y-1/2" },
                          { src: "/assets/eatin-orbit-3.png", pos: "bottom-0 left-1/2 -translate-x-1/2" },
                          { src: "/assets/eatin-orbit-4.png", pos: "left-0 top-1/2 -translate-y-1/2" },
                        ].map((dish) => (
                          <div key={dish.src} className={`absolute ${dish.pos}`}>
                            <img
                              src={dish.src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="h-[52px] w-[52px] select-none rounded-full border-2 border-[#e59a2e] object-cover shadow-[0_10px_24px_rgba(0,0,0,0.55)] animate-[spin_14s_linear_infinite_reverse] [will-change:transform] md:[animation-play-state:paused] md:group-hover:[animation-play-state:running] sm:h-[68px] sm:w-[68px]"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Center rotating signature bowl */}
                      <img
                        src="/assets/eatin-bowl.png"
                        alt="EatIn signature bowl"
                        className="relative z-10 h-auto w-[190px] select-none drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)] animate-[spin_18s_linear_infinite] [will-change:transform] md:[animation-play-state:paused] md:group-hover:[animation-play-state:running] sm:w-[245px]"
                      />
                    </div>
                  </>
                )}

                {/* Top copy layout */}
                {card.id !== "eatin" && card.layout === "top-copy" && (
                  <>
                    <div className="flex flex-col gap-3 pr-4">
                      <span
                        className="text-[11px] font-bold uppercase tracking-[1.6px]"
                        style={{ color: card.accent }}
                      >
                        {card.num} / {card.category}
                      </span>
                      {card.titleLogo ? (
                        <img
                          src={card.titleLogo}
                          alt={card.title}
                          className="h-[38px] w-auto self-start object-contain object-left"
                        />
                      ) : (
                        <h3 className="text-[32px] font-bold leading-[1.08] tracking-[-0.03em]">
                          {card.title}
                        </h3>
                      )}
                      <p className={`text-[14.5px] leading-[22px] ${descClass}`}>
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-8 flex flex-1 items-end justify-center overflow-hidden">
                      {card.id === "healthease" ? (
                        <HealthEaseCoverFaces active={isHovered} />
                      ) : (
                        <img
                          src={activeImg}
                          alt={card.title}
                          className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          style={{
                            maskImage:
                              "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,1) 35%)",
                            WebkitMaskImage:
                              "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,1) 35%)",
                          }}
                        />
                      )}
                    </div>
                  </>
                )}

                {/* Bottom copy layout */}
                {card.layout === "bottom-copy" && (
                  <>
                    <span
                      className="self-start text-[11px] font-bold uppercase tracking-[1.6px]"
                      style={{ color: card.accent }}
                    >
                      {card.num} / {card.category}
                    </span>
                    <div className="flex flex-1 items-center justify-center overflow-hidden py-6">
                      {card.image && (
                        <img
                          src={activeImg}
                          alt={card.title}
                          className="h-[210px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      )}
                      {card.logo && (
                        <img
                          src={card.logo}
                          alt={card.title}
                          className="h-auto w-full max-w-[260px] select-none mix-blend-screen transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      )}
                    </div>
                    <div className="flex flex-col gap-3">
                      {!card.logo &&
                        (card.titleLogo ? (
                          <img
                            src={card.titleLogo}
                            alt={card.title}
                            className="h-[38px] w-auto self-start object-contain object-left"
                          />
                        ) : (
                          <h3 className="text-[32px] font-bold leading-[1.08] tracking-[-0.03em]">
                            {card.title}
                          </h3>
                        ))}
                      <p className={`text-[14.5px] leading-[22px] ${descClass}`}>
                        {card.desc}
                      </p>
                    </div>
                  </>
                )}

                {/* Centered dark spotlight layout */}
                {card.id !== "eatin" && card.layout === "center-dark" && (
                  <>
                    <span
                      className="self-start text-[11px] font-bold uppercase tracking-[1.6px]"
                      style={{ color: card.accent }}
                    >
                      {card.num} / {card.category}
                    </span>

                    <div
                      className={`relative my-6 flex items-center justify-center ${
                        card.isToki
                          ? "h-[210px] w-[210px] rounded-full border border-white/10 bg-[#111111]"
                          : "h-[160px] w-full px-4"
                      }`}
                    >
                      {card.isToki ? (
                        <div className="relative flex h-[118px] w-[118px] items-center justify-center rounded-full bg-white text-[#050505] shadow-[0_0_55px_rgba(255,255,255,0.28)] transition-transform duration-500 group-hover:scale-105">
                          <div className="flex flex-col items-center gap-2.5">
                            <motion.div
                              className="flex items-center gap-3"
                              animate={tokiHovered ? { x: [0, 3, -3, 0] } : { x: 0 }}
                              transition={
                                tokiHovered
                                  ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
                                  : { duration: 0.2 }
                              }
                            >
                              <motion.span
                                className="h-6 w-3 rounded-full bg-[#050505]"
                                animate={tokiHovered ? { scaleY: [1, 1, 0.12, 1, 1] } : { scaleY: 1 }}
                                transition={
                                  tokiHovered
                                    ? { duration: 2.2, times: [0, 0.42, 0.5, 0.58, 1], repeat: Infinity }
                                    : { duration: 0.2 }
                                }
                              />
                              <motion.span
                                className="h-6 w-3 rounded-full bg-[#050505]"
                                animate={tokiHovered ? { scaleY: [1, 1, 0.12, 1, 1] } : { scaleY: 1 }}
                                transition={
                                  tokiHovered
                                    ? { duration: 2.2, times: [0, 0.42, 0.5, 0.58, 1], repeat: Infinity }
                                    : { duration: 0.2 }
                                }
                              />
                            </motion.div>
                            <motion.span
                              className="w-6 rounded-full bg-[#050505]"
                              animate={
                                tokiHovered
                                  ? { height: [6, 15, 6, 17, 6], width: [24, 18, 26, 18, 24] }
                                  : { height: 6, width: 24 }
                              }
                              transition={
                                tokiHovered
                                  ? { duration: 0.55, repeat: Infinity, ease: "easeInOut" }
                                  : { duration: 0.2 }
                              }
                            />
                          </div>
                        </div>
                      ) : card.logo ? (
                        <img
                          src={card.logo}
                          alt={card.title}
                          className="h-auto w-full max-w-[290px] select-none transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : card.id === "eatin" ? (
                        <div className="flex size-[128px] items-center justify-center rounded-[32px] bg-[#e84118] text-white shadow-[0_24px_50px_-14px_rgba(232,65,24,0.5)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                          <svg width="68" height="68" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                            <path d="M9 17.5C9 21.6421 12.134 24.5 16 24.5C19.866 24.5 23 21.6421 23 17.5H9Z" fill="currentColor" />
                            <rect x="8" y="15.5" width="16" height="2.4" rx="1.2" fill="currentColor" />
                            <path d="M12.5 12.2C12.5 10.6 13.5 9.8 13.5 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            <path d="M16.2 12.2C16.2 10.6 17.2 9.8 17.2 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            <path d="M19.8 12.2C19.8 10.6 20.8 9.8 20.8 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                          </svg>
                        </div>
                      ) : (
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-[170px] w-[170px] rounded-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {!card.logo && (
                        <h3 className={`text-[32px] font-bold leading-[1.08] tracking-[-0.03em] ${isDark ? "text-white" : "text-[#1f1411]"}`}>
                          {card.title}
                        </h3>
                      )}
                      <p className={`text-[14.5px] leading-[22px] ${descClass}`}>
                        {card.desc}
                      </p>
                    </div>
                  </>
                )}
              </a>
              </article>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
