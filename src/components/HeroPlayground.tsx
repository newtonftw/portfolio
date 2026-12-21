import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react";

type DeckCard = {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  accent: string;
  bg: string;
  image?: string;
  href: string;
  meta: string;
};

const DECK_CARDS: DeckCard[] = [
  {
    id: "flex",
    index: "01 / 05",
    category: "B2B SaaS · LLMOps",
    title: "Flex",
    summary:
      "Unifies no-code AI workflow automation, real-time execution monitoring, and granular token spend analytics.",
    accent: "#60a5fa",
    bg: "linear-gradient(145deg, #18181b 0%, #1e293b 100%)",
    image: "/assets/f4cc309d460c7531.png",
    href: "/flex/",
    meta: "Dashboard · Design System",
  },
  {
    id: "local-grocer",
    index: "02 / 05",
    category: "Grocery · Mobile",
    title: "Local Grocer",
    summary:
      "A neighborhood grocery delivery app designed around fast browsing, local shops, and everyday staples.",
    accent: "#4ade80",
    bg: "linear-gradient(145deg, #0d2b1f 0%, #1b4d38 100%)",
    image: "/assets/391bbf2d4dd807e4.png",
    href: "/localgrocer/",
    meta: "Case Study · Prototype",
  },
  {
    id: "first-show",
    index: "03 / 05",
    category: "Entertainment · Cinema",
    title: "First Show",
    summary:
      "A moviegoing experience for discovering films, comparing showtimes, and booking seats effortlessly.",
    accent: "#4ade5a",
    bg: "linear-gradient(145deg, #141311 0%, #232820 100%)",
    image: "/assets/f8a90ab42655f1f9.png",
    href: "/firstshow/",
    meta: "22-Slide Case Study",
  },
  {
    id: "healthease",
    index: "04 / 05",
    category: "Healthcare · Product",
    title: "HealthEase",
    summary:
      "A calm, accessible healthcare experience focused on finding care and managing appointments.",
    accent: "#38bdf8",
    bg: "linear-gradient(145deg, #101f44 0%, #1e3a8a 100%)",
    image: "/assets/814d31caf332c4e3.png",
    href: "/healthease/",
    meta: "Product Design",
  },
  {
    id: "toki-moki",
    index: "05 / 05",
    category: "AI Workspace · Guide",
    title: "Toki Moki",
    summary:
      "A project-first AI workspace concept paired with the live portfolio assistant powering this site.",
    accent: "#c084fc",
    bg: "linear-gradient(145deg, #1d1135 0%, #4c1d95 100%)",
    href: "/tokimoki/",
    meta: "AI · Interactive",
  },
];

function InteractiveTopCard({
  card,
  onSwipe,
}: {
  card: DeckCard;
  onSwipe: (dir: 1 | -1) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const opacity = useTransform(x, [-260, -140, 0, 140, 260], [0.4, 0.9, 1, 0.9, 0.4]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 85 || info.velocity.x > 450) {
      onSwipe(1);
    } else if (info.offset.x < -85 || info.velocity.x < -450) {
      onSwipe(-1);
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      style={{ x, rotate, opacity, backgroundImage: card.bg }}
      initial={{ scale: 0.92, y: 18, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ scale: 0.88, y: -14, opacity: 0, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      whileTap={{ cursor: "grabbing" }}
      className="relative z-30 flex h-[340px] w-full max-w-[460px] cursor-grab flex-col justify-between overflow-hidden rounded-[26px] border border-white/15 p-5 text-white shadow-[0_28px_60px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.18)] sm:h-[360px] sm:p-6 select-none touch-none"
    >
      {/* Top artwork or Toki Moki emblem */}
      <div className="relative h-[150px] w-full overflow-hidden rounded-[18px] border border-white/10 bg-black/25 sm:h-[168px]">
        {card.image ? (
          <img
            src={card.image}
            alt={card.title}
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(192,132,252,0.55),rgba(17,11,30,0.95)_72%)]">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-[#7c3aed] shadow-[0_0_40px_rgba(192,132,252,0.55)]">
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-3.5 w-2 rounded-full bg-white" />
                  <span className="h-3.5 w-2 rounded-full bg-white" />
                </div>
                <span className="h-1 w-4 rounded-full bg-white/90" />
              </div>
            </div>
          </div>
        )}
        <span
          className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[1.4px] text-white/90 backdrop-blur-sm"
        >
          {card.index}
        </span>
      </div>

      {/* Card copy */}
      <div className="flex flex-col gap-1.5 pt-3">
        <div className="flex items-center justify-between gap-2">
          <p
            className="text-[11px] font-bold uppercase tracking-[1.5px]"
            style={{ color: card.accent }}
          >
            {card.category}
          </p>
          <span className="text-[11px] font-medium text-white/55">{card.meta}</span>
        </div>
        <h3 className="text-[26px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[30px]">
          {card.title}
        </h3>
        <p className="line-clamp-2 text-[14px] leading-[20px] text-white/75">
          {card.summary}
        </p>
      </div>

      {/* Footer action */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-[11px] font-medium uppercase tracking-[1.3px] text-white/40">
          ← Drag card →
        </span>
        <a
          href={card.href}
          onPointerDown={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#141021]"
        >
          View case study ↗
        </a>
      </div>
    </motion.div>
  );
}

/** Professional interactive stacked card deck for the Home screen. */
export default function HeroPlayground() {
  const [active, setActive] = useState(0);
  const count = DECK_CARDS.length;

  const step = (dir: 1 | -1) => {
    setActive((prev) => (prev + dir + count) % count);
  };

  const current = DECK_CARDS[active];
  const nextCard = DECK_CARDS[(active + 1) % count];
  const thirdCard = DECK_CARDS[(active + 2) % count];

  return (
    <section
      aria-label="Interactive project card deck"
      className="relative overflow-hidden rounded-[22px] sm:rounded-[30px] border border-[#2a223d] bg-[radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.16),transparent_55%),#100d1b] px-5 py-8 sm:px-10 sm:py-12 lg:px-14"
    >
      <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12">
        {/* Left editorial column */}
        <div className="flex w-full flex-col items-start gap-4 lg:max-w-[380px]">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.8px] text-[#c084fc]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#c084fc] shadow-[0_0_10px_#c084fc]"
            />
            Interactive Deck
          </p>
          <h2 className="text-[30px] font-bold leading-[1.1] tracking-[-1.2px] text-[#f5f3ff] sm:text-[40px]">
            Swipe through selected work.
          </h2>
          <p className="text-[15px] leading-[23px] text-[#b8b0cc] sm:text-[16px]">
            Drag the top card left or right to shuffle the stack, or click any
            card to jump straight into the full case study.
          </p>

          {/* Controls */}
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous card"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[16px] text-white transition-colors hover:border-[#c084fc]/60 hover:bg-white/[0.12]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next card"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[16px] text-white transition-colors hover:border-[#c084fc]/60 hover:bg-white/[0.12]"
            >
              →
            </button>
            <div className="ml-2 flex items-center gap-1.5">
              {DECK_CARDS.map((card, i) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${card.title}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === active ? "w-6 bg-[#c084fc]" : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right draggable stacked deck */}
        <div className="relative flex h-[380px] w-full max-w-[480px] items-center justify-center sm:h-[400px]">
          {/* Back card 2 */}
          <motion.div
            key={`back-2-${thirdCard.id}`}
            aria-hidden="true"
            animate={{ scale: 0.88, y: 24, rotate: 6, opacity: 0.45 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            style={{ backgroundImage: thirdCard.bg }}
            className="pointer-events-none absolute z-10 h-[340px] w-full max-w-[460px] rounded-[26px] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:h-[360px]"
          />

          {/* Back card 1 */}
          <motion.div
            key={`back-1-${nextCard.id}`}
            aria-hidden="true"
            animate={{ scale: 0.94, y: 12, rotate: -4, opacity: 0.72 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            style={{ backgroundImage: nextCard.bg }}
            className="pointer-events-none absolute z-20 h-[340px] w-full max-w-[460px] rounded-[26px] border border-white/15 shadow-[0_24px_48px_rgba(0,0,0,0.6)] sm:h-[360px]"
          />

          {/* Draggable top card */}
          <AnimatePresence mode="popLayout" initial={false}>
            <InteractiveTopCard key={current.id} card={current} onSwipe={step} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
