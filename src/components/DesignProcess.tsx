import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";

type Phase = {
  id: string;
  num: string;
  short: string;
  title: string;
  summary: string;
  tags: ReadonlyArray<string>;
  accent: string;
  cx: string;
  cy: string;
};

const AUTO_MS = 5200;

const PHASES: ReadonlyArray<Phase> = [
  {
    id: "discover",
    num: "01",
    short: "Discover",
    title: "Discover & Define",
    summary: "Goals, constraints, UX audits & IA before Figma.",
    tags: ["LocalGrocer", "FLEX", "FirstShow", "HealthEase"],
    accent: "#c084fc",
    cx: "66%",
    cy: "28%",
  },
  {
    id: "ideate",
    num: "02",
    short: "Ideate",
    title: "Ideate & Sketch",
    summary: "Paper sketches first. AI to stress-test edge cases.",
    tags: ["Sketching", "Figma AI", "Stitch", "Claude"],
    accent: "#818cf8",
    cx: "74%",
    cy: "56%",
  },
  {
    id: "systems",
    num: "03",
    short: "Systems",
    title: "Wireframe & Systems",
    summary: "Semantic tokens, Auto Layout & responsive components.",
    tags: ["Auto Layout", "Tokens", "Geist", "Tailwind"],
    accent: "#38bdf8",
    cx: "62%",
    cy: "64%",
  },
  {
    id: "craft",
    num: "04",
    short: "Craft",
    title: "Visual Craft & Proto",
    summary: "High-contrast UI, 3D visuals & motion prototypes.",
    tags: ["Vectary", "Midjourney", "Motion", "FirstShow"],
    accent: "#f472b6",
    cx: "72%",
    cy: "42%",
  },
  {
    id: "handoff",
    num: "05",
    short: "Handoff",
    title: "Test & Handoff",
    summary: "Real feedback into dev-ready React & Vite specs.",
    tags: ["Testing", "React", "Vite", "Format"],
    accent: "#4ade80",
    cx: "68%",
    cy: "68%",
  },
];

function TypeLine({
  text,
  speed = 24,
  delay = 0,
  cursorColor = "#c084fc",
}: {
  text: string;
  speed?: number;
  delay?: number;
  cursorColor?: string;
}) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    setShown(0);
    let i = 0;
    let intervalId = 0;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        i += 1;
        setShown(i);
        if (i >= text.length) window.clearInterval(intervalId);
      }, speed);
    }, delay);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return (
    <span>
      {text.slice(0, shown)}
      {shown < text.length && (
        <span
          className="ml-0.5 inline-block h-[0.95em] w-[2px] animate-pulse align-middle"
          style={{ backgroundColor: cursorColor }}
        />
      )}
    </span>
  );
}

function DiscoverVisual({ accent }: { accent: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
      <svg viewBox="0 0 300 180" className="w-full max-w-[300px] overflow-visible">
        <defs>
          <filter id="dp-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d="M55 48 C90 48, 105 90, 150 90" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
        <path d="M55 132 C90 132, 105 90, 150 90" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
        <path d="M150 90 L245 90" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" fill="none" />

        <motion.circle r="3.5" fill="#ffffff" filter="url(#dp-glow)">
          <animateMotion dur="2.1s" repeatCount="indefinite" path="M55 48 C90 48, 105 90, 150 90 L245 90" />
        </motion.circle>
        <motion.circle r="3.5" fill={accent} filter="url(#dp-glow)">
          <animateMotion dur="2.1s" begin="1.05s" repeatCount="indefinite" path="M55 132 C90 132, 105 90, 150 90 L245 90" />
        </motion.circle>

        {[
          { x: 10, y: 30, w: 72, label: "Goals" },
          { x: 10, y: 114, w: 72, label: "Audits" },
          { x: 114, y: 72, w: 72, label: "IA Map" },
        ].map((n) => (
          <g key={n.label}>
            <rect x={n.x} y={n.y} width={n.w} height="36" rx="10" fill="#19142b" stroke="rgba(255,255,255,0.2)" />
            <text x={n.x + n.w / 2} y={n.y + 22} textAnchor="middle" fill="#f5f3ff" fontSize="11" fontWeight="700">
              {n.label}
            </text>
          </g>
        ))}

        <g>
          <rect x="212" y="70" width="80" height="40" rx="20" fill={`${accent}26`} stroke={accent} strokeWidth="1.5" />
          <text x="252" y="94" textAnchor="middle" fill={accent} fontSize="11" fontWeight="700">
            Clarity
          </text>
        </g>
      </svg>
    </div>
  );
}

function IdeateVisual({ accent }: { accent: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div className="relative w-full max-w-[270px] rounded-2xl border border-dashed border-white/25 bg-black/35 p-4">
        <motion.span
          className="absolute -right-2 -top-2 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[1.2px] text-white"
          style={{ borderColor: accent, backgroundColor: "#141024", boxShadow: `0 0 18px ${accent}55` }}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          AI × Sketch
        </motion.span>
        <div className="grid grid-cols-2 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="flex h-12 flex-col justify-center gap-1.5 rounded-xl border bg-white/[0.03] px-3"
              animate={{
                borderColor: ["rgba(255,255,255,0.12)", accent, "rgba(255,255,255,0.12)"],
                scale: [1, 1.03, 1],
              }}
              transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity }}
            >
              <span className="h-1.5 w-3/4 rounded-full bg-white/40" />
              <span className="h-1.5 w-1/2 rounded-full bg-white/20" />
            </motion.div>
          ))}
        </div>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute h-2.5 w-2.5 rounded-full bg-white"
          style={{ boxShadow: `0 0 12px ${accent}` }}
          animate={{
            left: ["12%", "78%", "78%", "12%", "12%"],
            top: ["24%", "24%", "76%", "76%", "24%"],
          }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white/50">
        Paper → Sounding Board → Real Logic
      </p>
    </div>
  );
}

function SystemsVisual({ accent }: { accent: string }) {
  const [showGuides, setShowGuides] = useState(true);
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div
        className="relative w-full max-w-[270px] overflow-hidden rounded-2xl border border-white/15 bg-[#120e20] p-4"
        style={
          showGuides
            ? {
                backgroundImage:
                  "linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }
            : undefined
        }
      >
        <div className="grid grid-cols-4 gap-2">
          {[
            { name: "Pri", c: "#38bdf8" },
            { name: "Ind", c: "#818cf8" },
            { name: "OK", c: "#4ade80" },
            { name: "Acc", c: "#f472b6" },
          ].map((tok, i) => (
            <motion.div
              key={tok.name}
              className="flex h-12 flex-col items-center justify-center rounded-xl border border-white/20 text-[10px] font-bold text-[#0b0912]"
              style={{ backgroundColor: tok.c }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, delay: i * 0.16, repeat: Infinity, ease: "easeInOut" }}
            >
              {tok.name}
            </motion.div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[10.5px] text-white/80">
          <span>Aa · Geist / Manrope</span>
          <span style={{ color: accent }}>Tokens</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShowGuides((g) => !g)}
        className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-[11px] font-semibold text-white/80 transition-colors hover:border-[#38bdf8] hover:text-white"
      >
        {showGuides ? "Hide Guides" : "Show Guides"}
      </button>
    </div>
  );
}

function CraftVisual() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div
        onClick={() => setFlipped((f) => !f)}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        style={{ perspective: 900 }}
        className="cursor-pointer"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-[64px] w-[220px]"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
            }}
            className="absolute inset-0 flex items-center justify-center rounded-full border border-white/30 text-[13px] font-bold uppercase tracking-[1.8px] text-white shadow-[0_0_34px_rgba(244,114,182,0.45)]"
          >
            Book Seats
          </div>
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: "linear-gradient(135deg, #22c55e 0%, #0ea5e9 100%)",
            }}
            className="absolute inset-0 flex items-center justify-center rounded-full border border-white/30 text-[13px] font-bold uppercase tracking-[1.8px] text-white shadow-[0_0_34px_rgba(74,222,90,0.45)]"
          >
            Confirmed ✓
          </div>
        </motion.div>
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white/50">
        Hover or tap to flip · FirstShow
      </p>
    </div>
  );
}

function HandoffVisual() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <div className="w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/15 bg-[#0a0812] shadow-[0_14px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[10px] text-white/45">handoff.tsx</span>
        </div>
        <div className="flex flex-col gap-1 p-4 font-mono text-[11.5px] leading-[19px]">
          <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }} className="text-white/45">
            // Figma → Production
          </motion.p>
          <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.16 }} className="text-[#c084fc]">
            tokens: <span className="text-white">semantic</span>
          </motion.p>
          <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.28 }} className="text-[#38bdf8]">
            stack: <span className="text-white">React + Vite</span>
          </motion.p>
          <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="text-[#4ade80]">
            status: <span className="font-bold">dev-ready ✓</span>
          </motion.p>
        </div>
      </div>
    </div>
  );
}

const EDIT_WAYPOINTS = [
  { key: "title", cx: "24%", cy: "26%", status: "editing title" },
  { key: "summary", cx: "26%", cy: "48%", status: "writing copy" },
  { key: "tags", cx: "22%", cy: "78%", status: "placing tags" },
  { key: "visual", cx: "70%", cy: "50%", status: "tweaking visual" },
  { key: "done", cx: "76%", cy: "72%", status: "done ✓" },
] as const;

/** Interactive 5-stage Design Process with Toki Moki live-editing every element on switch. */
export default function DesignProcess() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [editStep, setEditStep] = useState(-1);

  useEffect(() => {
    if (!inView) return;
    setEditStep(0);
    const t1 = window.setTimeout(() => setEditStep(1), 620);
    const t2 = window.setTimeout(() => setEditStep(2), 1350);
    const t3 = window.setTimeout(() => setEditStep(3), 2050);
    const t4 = window.setTimeout(() => setEditStep(4), 3000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [active, inView]);

  useEffect(() => {
    if (!inView || paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PHASES.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [inView, paused, active]);

  const phase = PHASES[active];
  const waypoint = EDIT_WAYPOINTS[Math.max(0, editStep)];
  const step = (dir: 1 | -1) => setActive((prev) => (prev + dir + PHASES.length) % PHASES.length);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex flex-col gap-5"
    >
      {/* Interactive 5-step timeline bar with live auto-progress */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {PHASES.map((p, i) => {
          const isCurrent = i === active;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`relative flex items-center gap-2.5 overflow-hidden rounded-[16px] border px-4 py-3 text-left transition-colors ${
                isCurrent
                  ? "border-white/25 bg-[#1b162d] text-white"
                  : "border-[#2a223d] bg-[#130f20] text-[#8e84a8] hover:border-white/15 hover:text-white"
              }`}
            >
              {isCurrent && (
                <>
                  <motion.span
                    layoutId="process-active-bg"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-15"
                    style={{ background: `linear-gradient(120deg, ${p.accent}, transparent 70%)` }}
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                  <motion.span
                    key={`progress-${active}-${paused}`}
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      paused
                        ? { duration: 0.2 }
                        : { duration: AUTO_MS / 1000, ease: "linear" }
                    }
                    style={{
                      backgroundColor: p.accent,
                      boxShadow: `0 0 12px ${p.accent}`,
                      transformOrigin: "left center",
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px]"
                  />
                </>
              )}
              <span
                className="relative z-10 text-[11px] font-bold tracking-[1.4px]"
                style={{ color: isCurrent ? p.accent : undefined }}
              >
                {p.num}
              </span>
              <span className="relative z-10 text-[13px] font-bold tracking-[-0.01em] sm:text-[14px]">
                {p.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated stage card with Toki Moki Figma-style live typing */}
      <div
        className="relative overflow-hidden rounded-[26px] border border-[#2a223d] bg-[#161224] transition-shadow duration-500"
        style={{
          boxShadow: `0 28px 60px -20px rgba(0,0,0,0.75), 0 0 80px -45px ${phase.accent}`,
        }}
      >
        {/* Gliding Toki Moki Figma cursor choreographed across every element */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-30 hidden sm:flex items-start gap-1.5"
          animate={{ left: waypoint.cx, top: waypoint.cy }}
          transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.65 }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="-mt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
          >
            <path
              d="M2 1.5L14 6.5L8.2 8.6L6.2 14.5L2 1.5Z"
              fill={phase.accent}
              stroke="#ffffff"
              strokeWidth="1"
            />
          </svg>
          <div
            className="flex items-center gap-1.5 rounded-full border border-white/25 px-2.5 py-1 text-[10.5px] font-bold text-white"
            style={{ backgroundColor: "#1a132c", boxShadow: `0 0 18px ${phase.accent}55` }}
          >
            <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-[#7c3aed]">
              <span className="flex items-center gap-[2px]">
                <span className="h-1.5 w-[2px] rounded-full bg-white" />
                <span className="h-1.5 w-[2px] rounded-full bg-white" />
              </span>
            </span>
            <span>Toki Moki</span>
            <span className="font-mono text-[9.5px] font-medium text-white/60">
              · {waypoint.status}
            </span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={phase.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Copy column with Toki Moki cursor & live typing */}
            <div className="relative flex flex-col justify-between gap-6 p-7 sm:p-9 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <p
                      className="text-[12px] font-bold uppercase tracking-[1.8px]"
                      style={{ color: phase.accent }}
                    >
                      {phase.num} / 05
                    </p>
                    {/* Mini Toki Moki live typing badge */}
                    <motion.span
                      initial={{ opacity: 0, x: -6, scale: 0.92 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 text-[10px] font-bold text-white/85"
                    >
                      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#7c3aed]">
                        <span className="flex items-center gap-[1.5px]">
                          <span className="h-1 w-[1.5px] rounded-full bg-white" />
                          <span className="h-1 w-[1.5px] rounded-full bg-white" />
                        </span>
                      </span>
                      Toki Moki
                    </motion.span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous phase"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[13px] text-white/80 transition-colors hover:border-white/35 hover:text-white"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next phase"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[13px] text-white/80 transition-colors hover:border-white/35 hover:text-white"
                    >
                      →
                    </button>
                  </div>
                </div>

                {/* Live-typed title & summary with moving Figma selection outline */}
                <div
                  className={`relative mt-4 rounded-lg px-1.5 py-0.5 transition-all duration-200 ${
                    editStep === 0 ? "ring-1" : "ring-0"
                  }`}
                  style={editStep === 0 ? { boxShadow: `0 0 0 1.5px ${phase.accent}` } : undefined}
                >
                  <h3 className="min-h-[1.15em] text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[38px]">
                    {editStep >= 0 ? (
                      <TypeLine text={phase.title} speed={28} cursorColor={phase.accent} />
                    ) : (
                      <span className="opacity-0">{phase.title}</span>
                    )}
                  </h3>
                </div>
                <div
                  className={`relative mt-3 rounded-lg px-1.5 py-1 transition-all duration-200 ${
                    editStep === 1 ? "ring-1" : "ring-0"
                  }`}
                  style={editStep === 1 ? { boxShadow: `0 0 0 1.5px ${phase.accent}` } : undefined}
                >
                  <p className="min-h-[48px] text-[16px] leading-[24px] text-[#b8b0cc] sm:text-[18px]">
                    {editStep >= 1 ? (
                      <TypeLine text={phase.summary} speed={15} cursorColor={phase.accent} />
                    ) : (
                      <span className="opacity-0">{phase.summary}</span>
                    )}
                  </p>
                </div>
              </div>

              <div
                className="flex flex-wrap gap-2 rounded-xl p-1.5 transition-all duration-200"
                style={editStep === 2 ? { boxShadow: `0 0 0 1.5px ${phase.accent}` } : undefined}
              >
                {phase.tags.map((tag, idx) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.85, y: 6 }}
                    animate={
                      editStep >= 2
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0.25, scale: 0.92, y: 4 }
                    }
                    transition={{ delay: idx * 0.06, type: "spring", stiffness: 320, damping: 24 }}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-[#e9e4f5]"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Live animated interactive visual column */}
            <div
              className="relative flex min-h-[260px] items-center justify-center border-t border-white/[0.06] transition-all duration-300 lg:col-span-7 lg:min-h-[300px] lg:border-l lg:border-t-0"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${phase.accent}24, transparent 70%), #100d1b`,
                boxShadow: editStep === 3 ? `inset 0 0 0 2px ${phase.accent}` : undefined,
              }}
            >
              <motion.div
                className="flex h-full w-full items-center justify-center"
                animate={
                  editStep >= 3
                    ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                    : { opacity: 0.08, scale: 0.95, filter: "blur(6px)" }
                }
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {editStep >= 3 && (
                  <>
                    {phase.id === "discover" && <DiscoverVisual accent={phase.accent} />}
                    {phase.id === "ideate" && <IdeateVisual accent={phase.accent} />}
                    {phase.id === "systems" && <SystemsVisual accent={phase.accent} />}
                    {phase.id === "craft" && <CraftVisual />}
                    {phase.id === "handoff" && <HandoffVisual />}
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
