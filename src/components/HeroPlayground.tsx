import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

type SnippetCard = {
  id: string;
  index: string;
  tag: string;
  title: string;
  accent: string;
  bg: string;
  href: string;
  body: ReactNode;
};

const SNIPPET_CARDS: SnippetCard[] = [
  {
    id: "flex-metrics",
    index: "01 / 06",
    tag: "FLEX · DASHBOARD SNAPSHOT",
    title: "AI Spend & Run Visibility",
    accent: "#60a5fa",
    bg: "linear-gradient(145deg, #111114 0%, #172132 100%)",
    href: "/flex/",
    body: (
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Total Runs", "12.4K"],
            ["Success Rate", "98.7%"],
            ["Tokens Tracked", "73.4M"],
            ["Total AI Cost", "$42.80"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[1.2px] text-white/45">{k}</p>
              <p className="mt-0.5 text-[20px] font-bold tracking-[-0.02em] text-white">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-[11px] text-white/65">
            <span>GPT-4o (50.2%)</span>
            <span>Claude 3.5 Sonnet (21.8%)</span>
          </div>
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[50.2%] bg-[#60a5fa]" />
            <div className="h-full w-[21.8%] bg-[#c084fc]" />
            <div className="h-full flex-1 bg-white/25" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "flex-ia",
    index: "02 / 06",
    tag: "FLEX · UX DECISION",
    title: "Persona: Alex, Founder",
    accent: "#93c5fd",
    bg: "linear-gradient(145deg, #141418 0%, #1e2430 100%)",
    href: "/flex/",
    body: (
      <div className="flex flex-col gap-3">
        <blockquote className="rounded-xl border-l-2 border-[#60a5fa] bg-white/[0.05] px-4 py-3 text-[15px] italic leading-[22px] text-white/90">
          “I just want it to work and tell me what it costs.”
        </blockquote>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            ["Dashboard", "Monitor"],
            ["Automation", "Build & Fix"],
            ["Resources", "Configure"],
          ].map(([top, sub]) => (
            <div key={top} className="rounded-xl border border-white/10 bg-black/30 px-2 py-2.5">
              <p className="text-[12px] font-bold text-white">{top}</p>
              <p className="mt-0.5 text-[10px] text-white/50">{sub}</p>
            </div>
          ))}
        </div>
        <p className="text-[12px] leading-[18px] text-white/60">
          Monitoring is separated from building so founders check health first, act second, and configure last.
        </p>
      </div>
    ),
  },
  {
    id: "local-grocer-flow",
    index: "03 / 06",
    tag: "LOCAL GROCER · CORE FLOW",
    title: "Built Around Staples",
    accent: "#4ade80",
    bg: "linear-gradient(145deg, #0b241a 0%, #163d2d 100%)",
    href: "/localgrocer/",
    body: (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {["Explore Local Shops", "→", "Everyday Staples", "→", "Your Cart", "→", "Checkout"].map(
            (step, i) =>
              step === "→" ? (
                <span key={i} className="text-[12px] text-[#4ade80]">
                  →
                </span>
              ) : (
                <span
                  key={step}
                  className="rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-3 py-1.5 text-[12px] font-semibold text-[#dcfce7]"
                >
                  {step}
                </span>
              )
          )}
        </div>
        <div className="rounded-xl border border-white/10 bg-black/25 p-3.5 text-[13px] leading-[20px] text-white/75">
          13 edge-to-edge case study slides paired with a live interactive shopping prototype at{" "}
          <span className="font-semibold text-[#86efac]">local-grocer</span>.
        </div>
      </div>
    ),
  },
  {
    id: "first-show-system",
    index: "04 / 06",
    tag: "FIRST SHOW · VISUAL SYSTEM",
    title: "Dark Cinema Aesthetic",
    accent: "#4ade5a",
    bg: "linear-gradient(145deg, #141311 0%, #1e241d 100%)",
    href: "/firstshow/",
    body: (
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { name: "Canvas", hex: "#191816" },
            { name: "Action", hex: "#4ade5a" },
            { name: "Rim Glow", hex: "#5eead4" },
          ].map((c) => (
            <div key={c.hex} className="overflow-hidden rounded-xl border border-white/15 bg-black/30">
              <div className="h-12 w-full" style={{ backgroundColor: c.hex }} />
              <div className="px-2.5 py-2">
                <p className="text-[11px] font-bold text-white">{c.name}</p>
                <p className="text-[10px] font-mono text-white/50">{c.hex}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[12.5px] leading-[19px] text-white/70">
          22-slide cinema booking case study featuring a see-through liquid-glass cursor designed for dark-room contrast.
        </p>
      </div>
    ),
  },
  {
    id: "healthease-ux",
    index: "05 / 06",
    tag: "HEALTHEASE · PRODUCT FOCUS",
    title: "Calm Patient Journeys",
    accent: "#38bdf8",
    bg: "linear-gradient(145deg, #0f1d3d 0%, #1e3a8a 100%)",
    href: "/healthease/",
    body: (
      <div className="flex flex-col gap-2.5">
        {[
          ["Find Care Quickly", "Clear filtering without medical jargon"],
          ["Manage Appointments", "Calm visual hierarchy that lowers stress"],
          ["Accessible Palette", "Soft cool blues anchored by high contrast"],
        ].map(([t, d]) => (
          <div key={t} className="rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5">
            <p className="text-[13px] font-bold text-white">{t}</p>
            <p className="mt-0.5 text-[12px] text-[#dbeafe]/75">{d}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "format-economics",
    index: "06 / 06",
    tag: "FORMAT · UNIT ECONOMICS",
    title: "Zero-to-One Validation",
    accent: "#e4e4e7",
    bg: "linear-gradient(145deg, #09090b 0%, #1f1f24 100%)",
    href: "/format/",
    body: (
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Units Sold", "~45 offline"],
            ["Gross Margin", "~33% / tee"],
            ["Cost → Price", "₹500 → ₹900"],
            ["Revenue", "₹20K – ₹40K"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[1.2px] text-white/45">{k}</p>
              <p className="mt-0.5 text-[17px] font-bold tracking-[-0.02em] text-white">{v}</p>
            </div>
          ))}
        </div>
        <p className="rounded-xl border-l-2 border-white bg-white/[0.05] px-3.5 py-2 text-[12px] leading-[18px] text-white/80">
          Closed strategically while still cash-positive instead of risking capital on paid ads.
        </p>
      </div>
    ),
  },
];

/** Hover-driven stacked card deck showing real snippets from each case study. No buttons. */
export default function HeroPlayground() {
  const [active, setActive] = useState(0);
  const [boom, setBoom] = useState<{ key: number; x: number; y: number; color: string } | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touchStartX = useRef<number | null>(null);
  const didSwipeRef = useRef(false);
  const autoCycleRef = useRef<number | undefined>(undefined);
  const sparksRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      color: string;
    }>
  >([]);
  const count = SNIPPET_CARDS.length;

  const resetAutoCycle = useCallback(() => {
    if (autoCycleRef.current) window.clearInterval(autoCycleRef.current);
    const isMobileLike = window.matchMedia("(hover: none), (max-width: 1023px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isMobileLike && !reduce) {
      autoCycleRef.current = window.setInterval(() => {
        setActive((prev) => (prev + 1) % count);
      }, 3000);
    }
  }, [count]);

  // Auto-cycle snapshots on mobile / touch viewports where there's no hover.
  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (max-width: 1023px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    resetAutoCycle();
    mq.addEventListener("change", resetAutoCycle);
    reduceMq.addEventListener("change", resetAutoCycle);
    return () => {
      if (autoCycleRef.current) window.clearInterval(autoCycleRef.current);
      mq.removeEventListener("change", resetAutoCycle);
      reduceMq.removeEventListener("change", resetAutoCycle);
    };
  }, [resetAutoCycle]);

  const fireBoom = useCallback((accent: string) => {
    const el = deckRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const palette = [accent, "#ffffff", "#c084fc", "#38bdf8"];

    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
      const spd = 2.2 + Math.random() * 5.2;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0,
        maxLife: 78 + Math.random() * 34,
        size: 3 + Math.random() * 3.5,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
    setBoom((prev) => ({ key: (prev?.key ?? 0) + 1, x: cx, y: cy, color: accent }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);

      const next: typeof sparksRef.current = [];
      for (const s of sparksRef.current) {
        s.life += 1;
        if (s.life >= s.maxLife) continue;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.965;
        s.vy *= 0.965;
        const alpha = 1 - s.life / s.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * alpha, 0, Math.PI * 2);
        ctx.fill();
        next.push(s);
      }
      ctx.globalAlpha = 1;
      sparksRef.current = next;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const selectCard = (idx: number) => {
    setActive(idx);
    fireBoom(SNIPPET_CARDS[idx].accent);
    resetAutoCycle();
  };

  const handleCardEnter = () => {
    const nextIdx = (active + 1) % count;
    selectCard(nextIdx);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 36) {
      didSwipeRef.current = true;
      const nextIdx = dx < 0 ? (active + 1) % count : (active - 1 + count) % count;
      selectCard(nextIdx);
    }
  };

  const current = SNIPPET_CARDS[active];
  const nextCard = SNIPPET_CARDS[(active + 1) % count];
  const thirdCard = SNIPPET_CARDS[(active + 2) % count];

  return (
    <section
      aria-label="Case study highlights interactive cards"
      className="relative grid w-full grid-cols-1 items-center gap-8 py-4 lg:grid-cols-[1fr_minmax(0,520px)_1fr] lg:gap-10"
    >
      {/* Full-viewport boom particles & shockwave ring */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-screen w-screen"
      />
      {boom && (
        <motion.div
          key={`boom-${boom.key}`}
          aria-hidden="true"
          initial={{ scale: 0.35, opacity: 0.95 }}
          animate={{ scale: 3.4, opacity: 0 }}
          transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            left: boom.x - 160,
            top: boom.y - 160,
            borderColor: boom.color,
            boxShadow: `0 0 48px ${boom.color}, inset 0 0 32px ${boom.color}55`,
          }}
          className="pointer-events-none fixed z-50 h-[320px] w-[320px] rounded-full border-[3px]"
        />
      )}

      {/* Left flank: Interactive vertical snippet index */}
      <div className="hidden lg:flex flex-col gap-2.5 self-center justify-self-start w-full max-w-[260px]">
        <p className="mb-1 text-[11px] font-bold uppercase tracking-[1.8px] text-[#8d82a8]">
          Case Study Snapshots
        </p>
        {SNIPPET_CARDS.map((card, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={card.id}
              type="button"
              onMouseEnter={() => {
                if (idx !== active) {
                  setActive(idx);
                  fireBoom(card.accent);
                }
              }}
              onClick={() => {
                setActive(idx);
                fireBoom(card.accent);
              }}
              className={`group flex items-center justify-between rounded-2xl border px-4 py-2.5 text-left transition-all duration-200 ${
                isActive
                  ? "border-white/25 bg-white/[0.08] text-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]"
                  : "border-white/5 bg-transparent text-white/50 hover:border-white/15 hover:bg-white/[0.04] hover:text-white/85"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="size-2 shrink-0 rounded-full transition-transform duration-200"
                  style={{
                    backgroundColor: isActive ? card.accent : "rgba(255,255,255,0.22)",
                    boxShadow: isActive ? `0 0 12px ${card.accent}` : "none",
                    transform: isActive ? "scale(1.25)" : "scale(1)",
                  }}
                />
                <span className="truncate text-[13px] font-semibold">
                  {card.title}
                </span>
              </div>
              <span className="ml-2 shrink-0 font-mono text-[11px] text-white/40">
                0{idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Center: Hover-switched & mobile-swipeable card stack */}
      <a
        href={current.href}
        aria-label={`Open ${current.title}`}
        onClick={(e) => {
          if (didSwipeRef.current) {
            e.preventDefault();
            didSwipeRef.current = false;
          }
        }}
        className="mx-auto block w-full max-w-[520px] focus:outline-none"
      >
        <div
          ref={deckRef}
          onMouseEnter={handleCardEnter}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex h-[360px] w-full cursor-pointer items-center justify-center touch-pan-y sm:h-[380px]"
        >
          {/* Back card 2 */}
          <motion.div
            key={`back-2-${thirdCard.id}`}
            aria-hidden="true"
            animate={{ scale: 0.88, y: 26, rotate: 6, opacity: 0.45 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            style={{ backgroundImage: thirdCard.bg }}
            className="pointer-events-none absolute z-10 h-[320px] w-full rounded-[26px] border border-white/10 shadow-[0_22px_45px_rgba(0,0,0,0.55)] sm:h-[340px]"
          />

          {/* Back card 1 */}
          <motion.div
            key={`back-1-${nextCard.id}`}
            aria-hidden="true"
            animate={{ scale: 0.94, y: 13, rotate: -4, opacity: 0.72 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            style={{ backgroundImage: nextCard.bg }}
            className="pointer-events-none absolute z-20 h-[320px] w-full rounded-[26px] border border-white/15 shadow-[0_26px_52px_rgba(0,0,0,0.65)] sm:h-[340px]"
          />

          {/* Active hover-switched case-study snippet card */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.94, y: 16, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -14, rotate: 3, transition: { duration: 0.16 } }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              style={{ backgroundImage: current.bg }}
              className="relative z-30 flex h-[320px] w-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/20 p-6 text-white shadow-[0_32px_68px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] select-none sm:h-[340px] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[1.7px]"
                    style={{ color: current.accent }}
                  >
                    {current.tag}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-white/45">
                    {current.index}
                  </span>
                </div>
                <h3 className="mt-1.5 text-[24px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[26px]">
                  {current.title}
                </h3>
              </div>

              <div className="pt-3">{current.body}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </a>

      {/* Mobile snapshot switcher strip with desktop boom animation */}
      <div className="flex lg:hidden w-full items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SNIPPET_CARDS.map((card, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => selectCard(idx)}
              style={
                isActive
                  ? {
                      borderColor: card.accent,
                      backgroundColor: `${card.accent}22`,
                      boxShadow: `0 0 18px -6px ${card.accent}`,
                    }
                  : undefined
              }
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-all ${
                isActive
                  ? "text-white"
                  : "border-white/12 bg-white/[0.04] text-white/60"
              }`}
            >
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: isActive ? card.accent : "rgba(255,255,255,0.3)" }}
              />
              <span className="font-mono text-[11px] opacity-75">0{idx + 1}</span>
              <span className="whitespace-nowrap">{card.title}</span>
            </button>
          );
        })}
      </div>

      {/* Right flank: Live counter, progress bar & quick open CTA */}
      <div className="hidden lg:flex flex-col items-start gap-5 self-center justify-self-end w-full max-w-[260px] rounded-[26px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
        <div className="flex w-full items-baseline justify-between">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-[52px] font-bold leading-none tracking-[-0.04em]"
              style={{ color: current.accent }}
            >
              0{active + 1}
            </motion.span>
          </AnimatePresence>
          <span className="font-mono text-[13px] font-semibold text-white/45">
            / 0{count}
          </span>
        </div>

        {/* Animated progress indicator */}
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${((active + 1) / count) * 100}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            style={{ backgroundColor: current.accent }}
          />
        </div>

        <p className="text-[13px] leading-[1.55] text-[#b8b0cc]">
          Hover onto the deck to cycle, or pick a snapshot on the left to jump straight to it.
        </p>

        <a
          href={current.href}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold text-[#0b0912] transition-transform hover:scale-[1.04]"
          style={{ backgroundColor: current.accent }}
        >
          Open case study ↗
        </a>
      </div>
    </section>
  );
}
