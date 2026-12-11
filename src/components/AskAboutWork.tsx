import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";

export type OrbTheme = "portfolio" | "flex" | "localgrocer" | "firstshow";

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
};

export default function AskAboutWork({ theme = "portfolio" }: { theme?: OrbTheme }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const palette = ORB_PALETTES[theme];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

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
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[360px] rounded-[22px] border border-[#e2dbee] bg-white/95 p-4 shadow-[0_20px_45px_-12px_rgba(20,16,32,0.28)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p
                  className="text-[11px] font-bold uppercase tracking-[1.5px]"
                  style={{ color: palette.accent }}
                >
                  AI Assistant
                </p>
                <h3 className="text-[17px] font-bold text-[#20182d]">
                  Ask about my work
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#6d667b] hover:bg-[#f3eff9] hover:text-[#20182d]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about Flex, First Show..."
                className="min-w-0 flex-1 rounded-full border border-[#e2dbee] bg-white px-4 py-2 text-[14px] text-[#20182d] placeholder:text-[#9a93a8] focus:border-[#5c32a6] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                style={{ backgroundColor: palette.accent }}
                className="shrink-0 rounded-full px-4 py-2 text-[13px] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "..." : "Ask"}
              </button>
            </form>

            {error && (
              <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-[13px] text-red-700">
                {error}
              </p>
            )}

            {answer && (
              <div className="mt-3 max-h-[220px] overflow-y-auto rounded-xl border border-[#e2dbee] bg-[#faf8fd] px-3.5 py-2.5 text-[13.5px] leading-[20px] text-[#20182d] whitespace-pre-wrap">
                {answer}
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
        {/* Moving fluid swirl layer 1 */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full opacity-75 blur-[6px] mix-blend-screen"
          style={{ background: palette.swirlA }}
          animate={{ rotate: 360, scale: [1, 1.12, 1] }}
          transition={{
            rotate: { duration: 7, ease: "linear", repeat: Infinity },
            scale: { duration: 4, ease: "easeInOut", repeat: Infinity },
          }}
        />
        {/* Moving fluid swirl layer 2 */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full opacity-65 blur-[8px] mix-blend-color-dodge"
          style={{ background: palette.swirlB }}
          animate={{ rotate: -360, scale: [1.08, 0.95, 1.08] }}
          transition={{
            rotate: { duration: 5.5, ease: "linear", repeat: Infinity },
            scale: { duration: 3.5, ease: "easeInOut", repeat: Infinity },
          }}
        />
        {/* 3D glass sphere rim & specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-white/45 shadow-[inset_0_3px_8px_rgba(255,255,255,0.7),inset_0_-6px_12px_rgba(0,0,0,0.45)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-6 -rotate-25 rounded-full bg-white/55 blur-[2px]"
        />
      </motion.button>
    </div>
  );
}
