import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";

export type OrbTheme = "portfolio" | "flex" | "localgrocer" | "firstshow" | "healthease";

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
};

export default function AskAboutWork({ theme = "portfolio" }: { theme?: OrbTheme }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [displayedAnswer, setDisplayedAnswer] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const palette = ORB_PALETTES[theme];
  const isTyping = answer !== null && displayedAnswer.length < answer.length;

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-toki-moki", onOpen);
    return () => window.removeEventListener("open-toki-moki", onOpen);
  }, []);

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

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    if (/\b(send|write|compose)\b.*\b(e?mail)\b|\b(e?mail)\s+(indrajeet|him|you)\b/i.test(trimmed)) {
      setOpen(false);
      setQuestion("");
      window.dispatchEvent(new CustomEvent("open-toki-moki-email"));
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

  return (
    <div className="fixed bottom-5 left-5 z-40 sm:bottom-8 sm:left-8">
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

            <form onSubmit={handleSubmit} className="relative z-10 mt-3.5 flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask Toki Moki about Flex, First Show..."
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
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,transparent_15%,rgba(3,4,12,0.85)_75%,#020208_100%)]"
        />

        {/* Deep background nebula layer */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full opacity-55 blur-[10px]"
          style={{ background: palette.swirlA }}
          animate={{ rotate: 360, scale: [1, 1.15, 1] }}
          transition={{
            rotate: { duration: 10, ease: "linear", repeat: Infinity },
            scale: { duration: 5, ease: "easeInOut", repeat: Infinity },
          }}
        />

        {/* Mid-ground sculpted 3D ribbon/petal layer */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]"
          animate={{ rotate: -360, scale: [0.96, 1.06, 0.96] }}
          transition={{
            rotate: { duration: 8, ease: "linear", repeat: Infinity },
            scale: { duration: 4, ease: "easeInOut", repeat: Infinity },
          }}
        >
          <defs>
            <linearGradient id={`orb-fold-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="45%" stopColor={palette.accent} stopOpacity="0.85" />
              <stop offset="100%" stopColor="#050510" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M52,16 C68,20 82,36 78,54 C74,70 56,82 40,74 C28,68 24,52 34,42 C42,34 58,38 62,48 C65,56 56,64 48,60"
            fill="none"
            stroke={`url(#orb-fold-${theme})`}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M28,32 C42,18 66,22 76,40 C84,54 74,76 56,80"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Foreground luminous swirl */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full opacity-55 blur-[5px] mix-blend-screen"
          style={{ background: palette.swirlB }}
          animate={{ rotate: 360, scale: [1.05, 0.92, 1.05] }}
          transition={{
            rotate: { duration: 6, ease: "linear", repeat: Infinity },
            scale: { duration: 3.5, ease: "easeInOut", repeat: Infinity },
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
    </div>
  );
}
