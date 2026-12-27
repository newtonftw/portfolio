import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type OrbTheme = "portfolio" | "flex" | "localgrocer" | "firstshow" | "healthease" | "format" | "eatin";

const ORB_PALETTES: Record<
  OrbTheme,
  {
    core: string;
    swirlA: string;
    swirlB: string;
    glow: string;
    accent: string;
  }
> = {
  portfolio: {
    core: "radial-gradient(circle at 35% 30%, #c084fc 0%, #6d28d9 45%, #1e1b4b 100%)",
    swirlA: "conic-gradient(from 0deg, #f472b6, #818cf8, #38bdf8, #c084fc, #f472b6)",
    swirlB: "conic-gradient(from 180deg, #22d3ee, #a855f7, #ec4899, #6366f1, #22d3ee)",
    glow: "0 10px 28px rgba(124, 58, 237, 0.45), 0 0 18px rgba(56, 189, 248, 0.3)",
    accent: "#5c32a6",
  },
  flex: {
    core: "radial-gradient(circle at 35% 30%, #e4e4e7 0%, #52525b 48%, #09090b 100%)",
    swirlA: "conic-gradient(from 0deg, #a1a1aa, #38bdf8, #f4f4f5, #6366f1, #a1a1aa)",
    swirlB: "conic-gradient(from 180deg, #71717a, #e4e4e7, #60a5fa, #27272a, #71717a)",
    glow: "0 10px 28px rgba(24, 24, 27, 0.45), 0 0 18px rgba(161, 161, 170, 0.3)",
    accent: "#282828",
  },
  localgrocer: {
    core: "radial-gradient(circle at 35% 30%, #bef264 0%, #217a4b 48%, #0b291d 100%)",
    swirlA: "conic-gradient(from 0deg, #91be44, #34d399, #fde047, #217a4b, #91be44)",
    swirlB: "conic-gradient(from 180deg, #4ade80, #a3e635, #10b981, #134030, #4ade80)",
    glow: "0 10px 28px rgba(33, 122, 75, 0.45), 0 0 18px rgba(145, 190, 68, 0.35)",
    accent: "#217a4b",
  },
  firstshow: {
    core: "radial-gradient(circle at 35% 30%, #5eead4 0%, #22c55e 45%, #0a1410 100%)",
    swirlA: "conic-gradient(from 0deg, #4ade5a, #5eead4, #38bdf8, #22c55e, #4ade5a)",
    swirlB: "conic-gradient(from 180deg, #2dd4bf, #a3e635, #4ade5a, #0f766e, #2dd4bf)",
    glow: "0 10px 28px rgba(74, 222, 90, 0.4), 0 0 18px rgba(94, 234, 212, 0.35)",
    accent: "#22c55e",
  },
  healthease: {
    core: "radial-gradient(circle at 35% 30%, #93c5fd 0%, #3f6ac2 45%, #0f172a 100%)",
    swirlA: "conic-gradient(from 0deg, #38bdf8, #818cf8, #93c5fd, #3f6ac2, #38bdf8)",
    swirlB: "conic-gradient(from 180deg, #60a5fa, #38bdf8, #6366f1, #1e3a8a, #60a5fa)",
    glow: "0 10px 28px rgba(63, 106, 194, 0.45), 0 0 18px rgba(56, 189, 248, 0.35)",
    accent: "#3f6ac2",
  },
  format: {
    core: "radial-gradient(circle at 35% 30%, #f4f4f5 0%, #3f3f46 48%, #09090b 100%)",
    swirlA: "conic-gradient(from 0deg, #ffffff, #a1a1aa, #27272a, #d4d4d8, #ffffff)",
    swirlB: "conic-gradient(from 180deg, #e4e4e7, #52525b, #f4f4f5, #18181b, #e4e4e7)",
    glow: "0 10px 28px rgba(255, 255, 255, 0.16), 0 0 18px rgba(161, 161, 170, 0.25)",
    accent: "#e4e4e7",
  },
  eatin: {
    core: "radial-gradient(circle at 35% 30%, #f3ecdc 0%, #e59a2e 48%, #1b1f27 100%)",
    swirlA: "conic-gradient(from 0deg, #e59a2e, #f3ecdc, #d97706, #1b1f27, #e59a2e)",
    swirlB: "conic-gradient(from 180deg, #fbbf24, #f3ecdc, #b45309, #1b1f27, #fbbf24)",
    glow: "0 10px 28px rgba(229, 154, 46, 0.4), 0 0 18px rgba(243, 236, 220, 0.25)",
    accent: "#e59a2e",
  },
};

const PROJECT_PAGES = [
  { name: "Flex", path: "/flex/", match: /\bflex\b/i },
  { name: "Local Grocer", path: "/localgrocer/", match: /\blocal\s*grocer\b/i },
  { name: "First Show", path: "/firstshow/", match: /\bfirst\s*show\b/i },
  { name: "HealthEase", path: "/healthease/", match: /\bhealth\s*ease\b/i },
  { name: "Toki Moki", path: "/tokimoki/", match: /\btoki\s*moki\b/i },
  { name: "EatIn", path: "/eatin/", match: /\beat\s*in\b/i },
] as const;

const PROMPT_SUGGESTIONS = [
  "What is Flex designed to solve?",
  "Open the Local Grocer project page",
  "How was this portfolio built?",
  "Tell me about the First Show app",
  "What makes HealthEase accessible?",
  "How does Toki Moki work?",
  "What are Indrajeet's core design skills?",
  "How did Format influence the design work?",
  "Open the Flex project page",
  "What design process does Indrajeet use?",
];

function getRandomPromptSuggestions() {
  const shuffled = [...PROMPT_SUGGESTIONS];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 3);
}

function getRequestedProjectPage(question: string) {
  const asksToOpenPage =
    /\b(?:open|show|view|visit|go\s+to|take\s+me\s+to|navigate\s+to|bring\s+me\s+to|let\s+me\s+see)\b/i.test(
      question,
    ) && !/\bshow\s+me\s+how\b/i.test(question);

  if (!asksToOpenPage) return null;
  return PROJECT_PAGES.find((project) => project.match.test(question)) ?? null;
}

export default function AskAboutWork({ theme = "portfolio" }: { theme?: OrbTheme }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [displayedAnswer, setDisplayedAnswer] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const palette = ORB_PALETTES[theme];
  const isTyping = answer !== null && displayedAnswer.length < answer.length;

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-toki-moki", onOpen);
    return () => window.removeEventListener("open-toki-moki", onOpen);
  }, []);

  useEffect(() => {
    if (open) setSuggestions(getRandomPromptSuggestions());
  }, [open]);

  useEffect(() => {
    if (!answer) {
      setDisplayedAnswer("");
      return;
    }
    setDisplayedAnswer("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setDisplayedAnswer(answer.slice(0, i));
      if (i >= answer.length) {
        window.clearInterval(id);
      }
    }, 18);
    return () => window.clearInterval(id);
  }, [answer]);

  async function submitQuestion(value: string) {
    const trimmed = value.trim();
    if (!trimmed || loading) return;

    if (/\b(send|write|compose)\b.*\b(e?mail)\b|\b(e?mail)\s+(indrajeet|him|you)\b/i.test(trimmed)) {
      setOpen(false);
      setQuestion("");
      window.dispatchEvent(new CustomEvent("open-toki-moki-email"));
      return;
    }

    const projectPage = getRequestedProjectPage(trimmed);
    if (projectPage) {
      setError(null);
      setQuestion("");
      setAnswer(`Opening the ${projectPage.name} project page...`);
      window.setTimeout(() => window.location.assign(projectPage.path), 500);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as { answer?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setAnswer(data.answer ?? "");
      }
    } catch {
      setError("Could not connect to the AI assistant.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void submitQuestion(question);
  }

  // Opening flight: a random start point on the screen edge, a random "hit" point on a
  // different edge, then it travels to its resting spot at the bottom-left.
  const reduceMotion = useReducedMotion();
  const [flight] = useState(() => {
    if (typeof window === "undefined") return null;
    const rest = window.innerWidth < 640 ? 20 : 32; // matches left/bottom offsets
    const size = window.innerWidth < 640 ? 56 : 64;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const maxX = w - size - rest; // button left edge, max
    const maxY = h - size - rest; // button top edge, max
    const edgePoint = (edge: number) => {
      const rx = rest + Math.random() * (maxX - rest);
      const ry = rest + Math.random() * (maxY - rest);
      return edge === 0 ? [rx, rest] : edge === 1 ? [maxX, ry] : edge === 2 ? [rx, maxY] : [rest, ry];
    };
    const startEdge = Math.floor(Math.random() * 4);
    const hitEdge = (startEdge + 1 + Math.floor(Math.random() * 3)) % 4; // always a different edge
    const [sx, sy] = edgePoint(startEdge);
    const [hx, hy] = edgePoint(hitEdge);
    // offsets are relative to the resting position (left: rest, top: maxY)
    return {
      x: [sx - rest, sx - rest, hx - rest, 0],
      y: [sy - maxY, sy - maxY, hy - maxY, 0],
    };
  });

  return (
    <motion.div
      className="fixed bottom-5 left-5 z-40 sm:bottom-8 sm:left-8"
      initial={reduceMotion || !flight ? false : { x: flight.x[0], y: flight.y[0] }}
      animate={reduceMotion || !flight ? undefined : { x: flight.x, y: flight.y }}
      transition={{ duration: 1.1, times: [0, 0.04, 0.45, 1], ease: ["easeOut", "easeOut", "easeInOut"], delay: 0.1 }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative mb-3 w-[calc(100vw-2.5rem)] max-w-[360px] overflow-hidden rounded-[24px] border border-white/20 bg-[#080810]/85 p-4 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-xl"
          >
            {/* Ambient moving glow matching the orb */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-2xl"
              style={{ background: palette.swirlA }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                {/* Toki Avatar */}
                <div
                  aria-hidden="true"
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/40 shadow-[0_4px_14px_rgba(0,0,0,0.45),inset_0_2px_4px_rgba(255,255,255,0.5)]"
                  style={{ background: palette.core }}
                >
                  <motion.div
                    className="pointer-events-none absolute -inset-2 rounded-full opacity-75 blur-[3px]"
                    style={{ background: palette.swirlA }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                  />
                  {/* Animated Toki eyes & talking mouth */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-1.5">
                    <motion.div
                      className="flex items-center gap-2"
                      animate={{ x: [0, 1.5, -1.5, 0] }}
                      transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
                    >
                      <motion.span
                        className="h-2 w-1 rounded-full bg-white shadow-[0_0_6px_#fff]"
                        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                        transition={{ duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
                      />
                      <motion.span
                        className="h-2 w-1 rounded-full bg-white shadow-[0_0_6px_#fff]"
                        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                        transition={{ duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
                      />
                    </motion.div>
                    <motion.span
                      className="w-2 rounded-full bg-white/90 shadow-[0_0_5px_#fff]"
                      animate={
                        isTyping || loading
                          ? { height: [2, 4.5, 2, 5, 2] }
                          : { height: 2 }
                      }
                      transition={
                        isTyping || loading
                          ? { duration: 0.45, repeat: Infinity, ease: "easeInOut" }
                          : { duration: 0.2 }
                      }
                    />
                  </div>
                  <div className="pointer-events-none absolute left-1.5 top-1 h-1.5 w-3 -rotate-25 rounded-full bg-white/50 blur-[1px]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/70">
                    Toki Moki · AI
                  </p>
                  <h3 className="text-[16px] font-bold text-white">
                    Ask about my work
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!answer && (
              <div className="relative z-10 mt-3.5 flex flex-wrap gap-1.5">
                <p className="basis-full px-1 text-[10px] font-bold uppercase tracking-[1.4px] text-white/55">
                  Try asking
                </p>
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void submitQuestion(suggestion)}
                    disabled={loading}
                    className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1.5 text-left text-[11px] leading-[15px] text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.14] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="relative z-10 mt-3.5 flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about a project or open its page..."
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                style={{ background: palette.core }}
                className="shrink-0 rounded-full border border-white/25 px-4 py-2 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(0,0,0,0.4)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {loading ? "..." : "Ask"}
              </button>
            </form>

            {error && (
              <p className="relative z-10 mt-3 rounded-xl border border-red-400/30 bg-red-500/15 px-3 py-2 text-[13px] text-red-200">
                {error}
              </p>
            )}

            {displayedAnswer && (
              <div className="relative z-10 mt-3 max-h-[220px] overflow-y-auto rounded-2xl border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-[13.5px] leading-[20px] text-white/90 whitespace-pre-wrap shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                {displayedAnswer}
                {isTyping && (
                  <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-white/80 align-middle" />
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky 3D Glass AI Orb */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Ask AI about my work"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full sm:h-16 sm:w-16"
        style={{
          background: palette.core,
          boxShadow: palette.glow,
        }}
      >
        {/* Deep dark void base for 3D depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,transparent_20%,rgba(3,4,12,0.3)_75%,rgba(2,2,8,0.65)_100%)]"
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background: palette.swirlA,
            opacity: 0.78,
            mixBlendMode: "screen",
            filter: "blur(1px)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 14, ease: "linear", repeat: Infinity }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full"
          style={{
            background: palette.swirlB,
            opacity: 0.65,
            mixBlendMode: "screen",
            filter: "blur(2px)",
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 9, ease: "linear", repeat: Infinity }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.22) 12%, transparent 36%), radial-gradient(circle at 50% 50%, transparent 48%, rgba(0,0,0,0.2) 72%, rgba(0,0,0,0.65) 100%)",
          }}
        />

        {/* 3D glass sphere Fresnel rim & deep inner shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-white/60 shadow-[inset_0_0_12px_rgba(255,255,255,0.55),inset_0_-10px_18px_rgba(0,0,0,0.75)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-6 -rotate-25 rounded-full bg-white/65 blur-[1.5px]"
        />
        {/* Animated Toki eyes & mouth on the sticky orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 flex flex-col items-center justify-center gap-2.5"
        >
          <motion.div
            className="flex items-center gap-3"
            animate={{ x: [0, 2, -2, 0] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          >
            <motion.span
              className="h-2.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]"
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
            />
            <motion.span
              className="h-2.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]"
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
            />
          </motion.div>
          <motion.span
            className="w-2.5 rounded-full bg-white/90 shadow-[0_0_6px_#fff]"
            animate={
              isTyping || loading
                ? { height: [2.5, 6, 2.5, 6.5, 2.5] }
                : { height: 2.5 }
            }
            transition={
              isTyping || loading
                ? { duration: 0.45, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
          />
        </div>
      </motion.button>
    </motion.div>
  );
}
