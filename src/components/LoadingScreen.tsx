import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const WORDS = ["FLEX", "LOCAL GROCER", "FIRST SHOW", "HEALTHEASE", "FORMAT", "INDRAJEET"] as const;

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px), (hover: none)").matches;
    const minDurationMs = isMobile ? 3800 : 2600;
    const fallbackMs = isMobile ? 5400 : 4200;
    const progressStepMs = isMobile ? 74 : 52;
    const wordStepMs = isMobile ? 600 : 420;
    const holdAt100Ms = isMobile ? 450 : 320;

    let pageLoaded = document.readyState === "complete";
    let minimumDurationElapsed = false;
    let finished = false;

    const finish = () => {
      if (pageLoaded && minimumDurationElapsed && !finished) {
        finished = true;
        setProgress(100);
        setWordIndex(WORDS.length - 1);
        window.setTimeout(() => setVisible(false), holdAt100Ms);
      }
    };
    const handleLoad = () => {
      pageLoaded = true;
      finish();
    };

    if (!pageLoaded) window.addEventListener("load", handleLoad, { once: true });

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => (prev >= 96 ? prev : Math.min(96, prev + 2)));
    }, progressStepMs);

    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev < WORDS.length - 1 ? prev + 1 : prev));
    }, wordStepMs);

    const minimumDurationTimer = window.setTimeout(() => {
      minimumDurationElapsed = true;
      finish();
    }, minDurationMs);

    const fallbackTimer = window.setTimeout(() => {
      pageLoaded = true;
      minimumDurationElapsed = true;
      finish();
    }, fallbackMs);

    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearInterval(progressTimer);
      window.clearInterval(wordTimer);
      window.clearTimeout(minimumDurationTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const done = progress >= 100;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Split curtain top & bottom panels */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0d0916]"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0d0916]"
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Center ambient glow */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.42) 0%, rgba(56,189,248,0.18) 42%, transparent 72%)",
            }}
            animate={{ scale: [0.92, 1.12, 0.92] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Foreground content */}
          <motion.div
            className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-8 sm:px-12 sm:py-10 text-white"
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
              <span>Indrajeet Kumar</span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#4ade5a] shadow-[0_0_8px_#4ade5a]" />
                Portfolio
              </span>
            </div>

            {/* Waking Toki Moki + cycling project word */}
            <div className="flex flex-col items-center gap-6">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
                transition={{
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.35 },
                  y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                }}
                className="flex size-[116px] items-center justify-center rounded-full bg-white text-[#140b24] shadow-[0_0_70px_rgba(167,139,250,0.55)]"
              >
                <div className="flex flex-col items-center gap-2.5">
                  <motion.div
                    className="flex items-center gap-3"
                    animate={{ x: [0, -5, 5, 0] }}
                    transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <motion.span
                      className="h-5 w-2.5 rounded-full bg-[#140b24]"
                      animate={{ scaleY: [0.12, 1, 1, 0.12, 1] }}
                      transition={{ duration: 1.4, times: [0, 0.2, 0.55, 0.65, 1] }}
                    />
                    <motion.span
                      className="h-5 w-2.5 rounded-full bg-[#140b24]"
                      animate={{ scaleY: [0.12, 1, 1, 0.12, 1] }}
                      transition={{ duration: 1.4, times: [0, 0.2, 0.55, 0.65, 1] }}
                    />
                  </motion.div>
                  <motion.span
                    className="rounded-full bg-[#140b24]"
                    animate={
                      done ? { height: 14, width: 22 } : { height: [5, 10, 5], width: [20, 16, 20] }
                    }
                    transition={{ duration: 0.55, repeat: done ? 0 : Infinity }}
                  />
                </div>
              </motion.div>

              <div className="flex h-10 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={WORDS[wordIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="text-[22px] sm:text-[28px] font-bold tracking-[0.22em] text-white/90"
                  >
                    {WORDS[wordIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom live progress bar + tabular percentage */}
            <div className="flex w-full max-w-[680px] flex-col gap-3">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/12">
                <motion.div
                  className="h-full origin-left rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #8b5cf6 0%, #38bdf8 38%, #4ade5a 72%, #fb923c 100%)",
                  }}
                  animate={{ scaleX: progress / 100 }}
                  transition={{ duration: 0.12, ease: "linear" }}
                />
              </div>
              <div className="flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.16em] text-white/55">
                <span>{done ? "Ready" : "Loading experience"}</span>
                <span className="tabular-nums text-[15px] text-white">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
