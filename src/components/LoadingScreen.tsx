import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let pageLoaded = document.readyState === "complete";
    let minimumDurationElapsed = false;
    let finished = false;

    const finish = () => {
      if (pageLoaded && minimumDurationElapsed && !finished) {
        finished = true;
        setVisible(false);
      }
    };
    const handleLoad = () => {
      pageLoaded = true;
      finish();
    };

    if (!pageLoaded) window.addEventListener("load", handleLoad, { once: true });

    const minimumDurationTimer = window.setTimeout(() => {
      minimumDurationElapsed = true;
      finish();
    }, 900);
    const fallbackTimer = window.setTimeout(() => {
      pageLoaded = true;
      minimumDurationElapsed = true;
      finish();
    }, 2500);

    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearTimeout(minimumDurationTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#15121a] text-white"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex h-full flex-col justify-between px-6 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-[10px] font-semibold tracking-[0.18em] text-white/65 sm:text-xs">
              <span>INDRAJEET KUMAR</span>
              <span className="hidden sm:inline">UI/UX DESIGNER · DEVELOPER</span>
            </div>

            <div className="overflow-hidden py-4">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="whitespace-nowrap text-[clamp(2.75rem,11vw,10rem)] font-extrabold leading-[0.82] tracking-[-0.085em]"
              >
                INDRAJEET
              </motion.p>
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 text-right text-[clamp(2.5rem,9vw,8rem)] font-extrabold leading-[0.82] tracking-[-0.075em] text-white/55"
              >
                KUMAR
              </motion.p>
            </div>

            <div className="flex items-center gap-4 border-t border-white/15 pt-4 text-[10px] font-semibold tracking-[0.18em] text-white/65 sm:text-xs">
              <span className="shrink-0">LOADING PORTFOLIO</span>
              <div className="h-px flex-1 overflow-hidden bg-white/20">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                  className="h-full origin-left bg-[#a78bfa]"
                />
              </div>
              <span className="shrink-0">01 — 01</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
