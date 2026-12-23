import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useScroll, useTransform } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";
import FormatCursor from "./FormatCursor";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.55, ease: EASE },
};

const TSHIRT_PATH =
  "M8 3.5L4 6L2 9.5L5.5 11.2L7 8.5V20.5H17V8.5L18.5 11.2L22 9.5L20 6L16 3.5C15.2 4.9 13.7 5.8 12 5.8C10.3 5.8 8.8 4.9 8 3.5Z";

const TICKER_ITEMS = [
  "STREETWEAR BRAND",
  "OFFLINE-FIRST D2C",
  "~45 UNITS SOLD",
  "₹800–900 / UNIT",
  "~33% GROSS MARGIN",
  "CASH-POSITIVE EXIT",
] as const;

const KPI_CARDS = [
  { value: "~45", label: "Units Sold", sub: "100% offline campus traction", accent: "#ff6b1a" },
  { value: "₹500–600", label: "Unit Cost", sub: "Lean direct sourcing", accent: "#ffffff" },
  { value: "₹800–900", label: "Selling Price", sub: "Zero heavy discounting", accent: "#ffffff" },
  { value: "~33%", label: "Gross Margin", sub: "₹250–300 profit per shirt", accent: "#4ade80" },
] as const;

const JOURNEY = [
  {
    step: "01",
    title: "Zero-to-One Validation",
    tag: "Campus Demand",
    body: "Tested real-world apparel demand through campus networks and word-of-mouth—moving ~45 tees offline and proving peers would pay ₹800–₹900.",
    accent: "#ff6b1a",
  },
  {
    step: "02",
    title: "Lean Solo Operations",
    tag: "Near-Zero Overhead",
    body: "Handled brand strategy, sourcing, inventory, pricing, and fulfillment solo. Kept overhead close to zero so every sale stayed profitable.",
    accent: "#facc15",
  },
  {
    step: "03",
    title: "The Online Scaling Wall",
    tag: "Capital Constraints",
    body: "Expanding past campus into e-commerce meant paid ads, payment/shipping stacks, and larger inventory buffers across sizes and returns.",
    accent: "#fb7185",
  },
  {
    step: "04",
    title: "Disciplined Cash-Positive Exit",
    tag: "Strategic Closure",
    body: "Instead of stretching thin or risking debt, closed Format early while still cash-positive offline—carrying the lessons straight into product design.",
    accent: "#4ade80",
  },
] as const;

const TAKEAWAYS = [
  {
    num: "01",
    title: "Offline Validation First",
    body: "Selling ~45 units face-to-face revealed unfiltered feedback on fit, fabric quality, and price sensitivity that analytics rarely surface.",
  },
  {
    num: "02",
    title: "Unit Economics > Vanity Metrics",
    body: "Healthy margins per shirt (~₹300) matter far more than chasing top-line sales—especially before scaling into paid digital acquisition.",
  },
  {
    num: "03",
    title: "Knowing When to Pause",
    body: "Shutting down early to preserve capital wasn’t failure; it was risk management grounded in real student financial constraints.",
  },
  {
    num: "04",
    title: "End-to-End Ownership",
    body: "Merchandising, customer psychology, pricing, and positioning—every lesson now shapes how I design e-commerce and UI/UX flows.",
  },
] as const;

const INSTA_POSTS = [
  "DPuASbmEooh",
  "DLDI59QoVxT",
  "DKOexELS6WP",
  "DKDfj-FBzWC",
  "DJ7lpP1THPr",
  "DJ6W_eiyGzi",
  "DJtF103y2gv",
  "DIa9NB3yvDS",
  "DIYRtl_SOue",
  "DIXAHcIzSXS",
  "DIW8GoCzRf5",
  "DIW4ySASln6",
  "DIW1JHOy6__",
  "DIWzsQCSDZy",
] as const;

function UnitEconomicsSimulator() {
  const [units, setUnits] = useState(45);
  const costPerUnit = 550;
  const pricePerUnit = 850;
  const profitPerUnit = pricePerUnit - costPerUnit;

  const revenue = units * pricePerUnit;
  const totalCost = units * costPerUnit;
  const totalProfit = units * profitPerUnit;
  const costPct = Math.round((costPerUnit / pricePerUnit) * 100);
  const marginPct = 100 - costPct;

  const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="rounded-[24px] border border-white/15 bg-[#121215] p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#ff6b1a]">
            Interactive Breakdown · Midpoint Assumptions
          </p>
          <h3 className="mt-1.5 text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-white">
            Unit Economics Explorer
          </h3>
        </div>
        <div className="inline-flex items-baseline gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-[1.2px] text-[#a1a1aa]">
            Volume
          </span>
          <span className="font-mono text-[20px] font-bold text-[#ff6b1a]">
            {units}
          </span>
          <span className="text-[12px] text-[#a1a1aa]">units</span>
        </div>
      </div>

      {/* Stacked proportional unit bar */}
      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between text-[12px] font-semibold">
          <span className="text-[#d4d4d8]">Sourcing Cost · ₹550 ({costPct}%)</span>
          <span className="text-[#4ade80]">Gross Margin · ₹300 ({marginPct}%)</span>
        </div>
        <div className="flex h-4 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${costPct}%` }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: EASE }}
            className="h-full bg-gradient-to-r from-[#3f3f46] to-[#71717a]"
          />
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${marginPct}%` }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            className="h-full bg-gradient-to-r from-[#ff6b1a] to-[#4ade80]"
          />
        </div>
      </div>

      {/* Live batch slider */}
      <div className="mt-7">
        <input
          type="range"
          min={10}
          max={100}
          step={5}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          aria-label="Adjust number of t-shirts sold"
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#ff6b1a]"
        />
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#71717a]">
          <span>10 units</span>
          <span className="text-[#ff6b1a]">Actual ≈ 45</span>
          <span>100 units</span>
        </div>
      </div>

      {/* Dynamic outputs */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-[18px] border border-white/10 bg-black/40 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#71717a]">
            Total Revenue
          </p>
          <p className="mt-1 font-mono text-[24px] font-bold text-white">
            {formatINR(revenue)}
          </p>
        </div>
        <div className="rounded-[18px] border border-white/10 bg-black/40 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#71717a]">
            Sourcing Cost
          </p>
          <p className="mt-1 font-mono text-[24px] font-bold text-[#a1a1aa]">
            {formatINR(totalCost)}
          </p>
        </div>
        <div className="rounded-[18px] border border-[#4ade80]/30 bg-[#4ade80]/10 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#86efac]">
            Gross Profit
          </p>
          <p className="mt-1 font-mono text-[24px] font-bold text-[#4ade80]">
            {formatINR(totalProfit)}
          </p>
        </div>
      </div>
    </div>
  );
}

function JourneyTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-12">
      {/* Static muted spine */}
      <div
        aria-hidden="true"
        className="absolute left-5 top-0 bottom-0 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
      />
      {/* Scroll-drawn vibrant gradient spine */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScale, originY: 0 }}
        className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#ff6b1a] via-[#facc15] to-[#4ade80] shadow-[0_0_16px_rgba(255,107,26,0.5)] md:left-1/2 md:-translate-x-1/2"
      />

      <div className="flex flex-col gap-10 md:gap-12">
        {JOURNEY.map((item, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div
              key={item.step}
              className={`relative grid grid-cols-1 items-center gap-6 pl-14 md:grid-cols-2 md:gap-12 md:pl-0`}
            >
              {/* Glowing milestone node on the spine */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.08 }}
                style={{
                  borderColor: item.accent,
                  boxShadow: `0 0 24px ${item.accent}88`,
                }}
                className="absolute left-5 top-6 z-10 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#0a0a0b] font-mono text-[11px] font-bold text-white md:left-1/2 md:top-1/2 md:size-10 md:-translate-y-1/2"
              >
                {item.step}
              </motion.div>

              {/* Step card alternating left & right */}
              <motion.article
                initial={{ opacity: 0, x: isLeft ? -36 : 36, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ type: "spring", stiffness: 180, damping: 24, delay: 0.05 }}
                whileHover={{ y: -4, borderColor: `${item.accent}99` }}
                className={`relative flex flex-col gap-4 overflow-hidden rounded-[22px] border border-white/12 bg-[#121215] p-6 sm:p-7 transition-colors ${
                  isLeft ? "md:col-start-1 md:text-right" : "md:col-start-2"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full opacity-20"
                  style={{
                    background: `radial-gradient(circle, ${item.accent} 0%, transparent 70%)`,
                  }}
                />
                <div
                  className={`relative z-10 flex items-center gap-3 ${
                    isLeft ? "md:flex-row-reverse" : "justify-between"
                  }`}
                >
                  <span
                    className="font-mono text-[12px] font-bold uppercase tracking-[1.6px]"
                    style={{ color: item.accent }}
                  >
                    Step {item.step}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[1px] text-[#d4d4d8]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="relative z-10 text-[22px] font-bold tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
                <p className="relative z-10 text-[15px] leading-[25px] text-[#b4b4bc]">
                  {item.body}
                </p>
              </motion.article>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function KeyTakeawaysDeck() {
  const [active, setActive] = useState(0);
  const current = TAKEAWAYS[active];

  return (
    <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Interactive selector list */}
      <div className="flex flex-col gap-3 lg:col-span-5">
        {TAKEAWAYS.map((t, i) => {
          const isActive = i === active;
          return (
            <button
              key={t.num}
              type="button"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-[18px] border px-5 py-4 text-left transition-all duration-200 ${
                isActive
                  ? "border-[#ff6b1a]/60 bg-[#ff6b1a]/12 text-white"
                  : "border-white/10 bg-[#121215] text-[#a1a1aa] hover:border-white/25 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={`font-mono text-[13px] font-bold ${
                    isActive ? "text-[#ff6b1a]" : "text-[#71717a]"
                  }`}
                >
                  {t.num}
                </span>
                <span className="truncate text-[15.5px] font-bold">
                  {t.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`text-[16px] transition-transform duration-200 ${
                  isActive ? "translate-x-0 text-[#ff6b1a]" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                }`}
              >
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated spotlight card */}
      <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-gradient-to-br from-[#18181c] to-[#0e0e11] p-7 sm:p-10 lg:col-span-7 min-h-[250px] flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, #ff6b1a 0%, transparent 70%)",
          }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.num}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-10 flex h-full flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[#ff6b1a]/40 bg-[#ff6b1a]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[1.6px] text-[#ff6b1a]">
                Takeaway {current.num} / 0{TAKEAWAYS.length}
              </span>
              <span className="font-mono text-[44px] sm:text-[56px] font-extrabold leading-none text-white/10">
                {current.num}
              </span>
            </div>

            <div>
              <h3 className="text-[26px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-white">
                {current.title}
              </h3>
              <p className="mt-3 max-w-[540px] text-[16px] sm:text-[17px] leading-[27px] text-[#c4c4cc]">
                {current.body}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function FormatPage() {
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#0a0a0b";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-cursor relative min-h-screen w-full overflow-x-clip bg-[#0a0a0b] text-white">
        <style>{`
          @keyframes format-ticker {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          .format-ticker-track {
            animation: format-ticker 22s linear infinite;
            will-change: transform;
          }
          @media (prefers-reduced-motion: reduce) {
            .format-ticker-track { animation: none; }
          }
        `}</style>

        {/* Subtle streetwear ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(60% 45% at 85% 15%, rgba(255,107,26,0.16) 0%, transparent 70%), radial-gradient(50% 40% at 15% 65%, rgba(255,255,255,0.06) 0%, transparent 70%)",
          }}
        />

        <FormatCursor />
        <BackToTop />
        <SiteNav active="format" base="/" theme="format" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-12 sm:px-8 sm:pt-20 lg:px-[80px] lg:pt-24">
          {/* Editorial Streetwear Hero */}
          <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-8"
            >
              <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[2.4px] text-[#ff6b1a]">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#ff6b1a]" />
                Brand Case Study · Solo Venture
              </p>
              <h1 className="mt-6">
                <img
                  src="/assets/format-logo.png"
                  alt="FORMAT"
                  className="h-auto w-full max-w-[600px] select-none mix-blend-screen"
                />
              </h1>
              <p className="mt-6 max-w-[660px] text-[18px] leading-[29px] text-[#b4b4bc] sm:text-[21px] sm:leading-[33px]">
                Independent streetwear clothing label built from zero—validated offline with ~45 units sold, ~33% unit margins, and a disciplined cash-positive exit.
              </p>
              <p className="mt-4 inline-flex max-w-full items-start gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[12.5px] font-medium leading-[19px] text-[#e4e4e7] sm:items-center sm:rounded-full sm:px-4 sm:py-1.5 sm:text-[13px]">
                <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#ff6b1a] sm:mt-0" />
                <span>
                  I still hold the rights to the name <strong className="font-semibold text-white">Format</strong> for an apparel brand.
                </span>
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.instagram.com/theformattt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-3 text-[14px] font-bold text-[#0a0a0b] transition-transform hover:scale-[1.03]"
                >
                  Instagram · @theformattt ↗
                </a>
                <a
                  href="#economics"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-white/15"
                >
                  Explore unit economics ↓
                </a>
              </div>
            </motion.div>

            {/* Rotating Streetwear Emblem Stamp */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
              className="hidden lg:col-span-4 lg:flex items-center justify-center"
            >
              <div className="relative flex size-[260px] items-center justify-center rounded-full border border-white/15 bg-white/[0.03]">
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-dashed border-[#ff6b1a]/45"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, ease: "linear", repeat: Infinity }}
                />
                <motion.svg
                  width="112"
                  height="112"
                  viewBox="0 0 24 24"
                  fill="none"
                  animate={{ rotate: [0, 8, -8, 0], y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="drop-shadow-[0_0_32px_rgba(255,107,26,0.45)]"
                >
                  <path d={TSHIRT_PATH} fill="#ffffff" />
                </motion.svg>
                <span className="absolute -bottom-3 rounded-full border border-[#ff6b1a]/50 bg-[#0a0a0b] px-4 py-1 text-[11px] font-bold uppercase tracking-[1.6px] text-[#ff6b1a]">
                  Offline · 2024–25
                </span>
              </div>
            </motion.div>
          </section>

          {/* Full-bleed bold orange marquee ticker */}
          <div className="relative left-1/2 -translate-x-1/2 my-14 w-screen overflow-hidden bg-[#ff6b1a] py-3.5 text-[#0a0a0b]">
            <div className="format-ticker-track flex w-max items-center gap-8 pr-8 text-[13px] font-extrabold uppercase tracking-[2px]">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-[#0a0a0b]" />
                </span>
              ))}
            </div>
          </div>

          {/* KPI Poster Grid */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KPI_CARDS.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-[#121215] p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#71717a]">
                  {kpi.label}
                </span>
                <span
                  className="my-3 text-[34px] sm:text-[38px] font-extrabold leading-none tracking-[-0.04em]"
                  style={{ color: kpi.accent }}
                >
                  {kpi.value}
                </span>
                <span className="text-[13px] text-[#a1a1aa]">{kpi.sub}</span>
              </motion.div>
            ))}
          </section>

          {/* Interactive Unit Economics Explorer */}
          <motion.section id="economics" {...fadeUp} className="mt-16 sm:mt-20">
            <UnitEconomicsSimulator />
          </motion.section>

          {/* Venture Story Timeline */}
          <section className="mt-20 sm:mt-24">
            <motion.div {...fadeUp}>
              <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#ff6b1a]">
                The Journey
              </p>
              <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-white sm:text-[42px]">
                From Campus Launch to Cash-Positive Exit
              </h2>
            </motion.div>

            <JourneyTimeline />
          </section>

          {/* Strategic Closure Spotlight */}
          <motion.section
            {...fadeUp}
            className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <div className="flex flex-col gap-4 rounded-[24px] border border-white/12 bg-[#121215] p-7 lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#fb7185]">
                Online Scaling Hurdles
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { title: "Paid Ads", desc: "Meta & IG customer acquisition costs" },
                  { title: "E-Commerce Stack", desc: "Site, payments & shipping logistics" },
                  { title: "Sizing Buffers", desc: "Inventory for returns & exchanges" },
                ].map((hurdle) => (
                  <div
                    key={hurdle.title}
                    className="rounded-[18px] border border-white/10 bg-black/40 p-4"
                  >
                    <p className="text-[15px] font-bold text-white">{hurdle.title}</p>
                    <p className="mt-1 text-[13px] leading-[19px] text-[#a1a1aa]">
                      {hurdle.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-[24px] border-l-4 border-[#ff6b1a] bg-gradient-to-br from-[#ff6b1a]/18 to-[#121215] p-7 lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#ff6b1a]">
                Disciplined Exit
              </p>
              <p className="mt-3 text-[18px] font-semibold leading-[28px] text-white">
                “Rather than stretching thin or taking on unsustainable debt, I closed Format while it was still cash-positive offline.”
              </p>
              <p className="mt-4 text-[13.5px] leading-[21px] text-[#d4d4d8]">
                I still hold the rights to the name <strong className="font-semibold text-white">Format</strong> for an apparel brand.
              </p>
            </div>
          </motion.section>

          {/* Key Takeaways Bento */}
          <section className="mt-20 sm:mt-24">
            <motion.div {...fadeUp}>
              <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#71717a]">
                What Carried Forward
              </p>
              <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-white sm:text-[42px]">
                Key Takeaways
              </h2>
            </motion.div>

            <KeyTakeawaysDeck />
          </section>

          {/* Instagram Posts Section Heading */}
          <motion.div {...fadeUp} className="mt-20 sm:mt-24">
            <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#71717a]">
              Archive · @theformattt
            </p>
            <h2 className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-white sm:text-[36px]">
              Brand Posts
            </h2>
          </motion.div>

          {/* Individual Instagram Posts (14 posts, newest first) */}
          <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INSTA_POSTS.map((code, idx) => (
              <motion.article
                key={code}
                {...fadeUp}
                className="flex flex-col overflow-hidden rounded-[22px] border border-white/15 bg-white shadow-[0_20px_50px_-14px_rgba(0,0,0,0.7)]"
              >
                <iframe
                  src={`https://www.instagram.com/p/${code}/embed/`}
                  title={`Format Instagram post ${idx + 1}`}
                  className="h-[520px] w-full border-0"
                  loading="lazy"
                  scrolling="no"
                />
              </motion.article>
            ))}
          </section>
          <p className="mt-4 text-[13px] text-[#71717a]">
            If any post doesn&apos;t load in your browser, view all posts directly on{" "}
            <a
              href="https://www.instagram.com/theformattt/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-[#d4d4d8]"
            >
              @theformattt ↗
            </a>
            .
          </p>

          <div className="mt-16 flex flex-col gap-12 sm:mt-24">
            <div>
              <a
                href="/"
                className="inline-flex items-center rounded-[100px] border border-white/20 bg-white px-[22px] py-[13px] text-[15px] font-bold text-[#0a0a0b] transition-colors hover:bg-[#e4e4e7]"
              >
                ← Back to portfolio
              </a>
            </div>
            <ContactSection theme="format" />
          </div>
        </main>

        <SiteFooter theme="format" />
      </div>
    </MotionConfig>
  );
}
