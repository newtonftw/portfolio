import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import InteractiveBackground from "../components/InteractiveBackground";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import LocalGrocerCursor from "./LocalGrocerCursor";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: EASE },
};

export default function LocalGrocerPage() {
  const [slide, setSlide] = useState<1 | 2>(1);

  // Match the overscroll / page background to the Local Grocer palette.
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#f6f9f4";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-cursor min-h-screen w-full overflow-x-hidden bg-[#f6f9f4]">
        <InteractiveBackground palette="localgrocer" />
        <LocalGrocerCursor />
        <BackToTop variant="green" />
        <SiteNav active="local-grocer" base="/" theme="localgrocer" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-[80px] lg:pt-20">
          <motion.section {...fadeUp} className="max-w-[900px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#217a4b] sm:text-[13px]">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#91be44]" />
              Grocery · 02 / 04
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-[#134030] sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
              Local Grocer
            </h1>
            <p className="mt-4 text-[16px] leading-[26px] text-[#4a6358] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
              A grocery delivery shopping app built around browsing and
              finding everyday staples.
            </p>
          </motion.section>
        </main>

        {/* Edge-to-edge slide — only controlled by the circular button below */}
        <section className="relative z-10 w-full overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {slide === 1 ? (
              <motion.div
                key="slide-1"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <video
                  src="/assets/local-grocer-slide-1.mp4"
                  poster="/assets/local-grocer-slide-1.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Local Grocer first slide"
                  className="block h-auto w-full"
                />
              </motion.div>
            ) : (
              <motion.div
                key="slide-2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <img
                  src="/assets/local-grocer-slide-2.gif"
                  alt="Local Grocer second slide"
                  className="block h-auto w-full"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Circular back + next-slide / next-page buttons */}
        <motion.div
          {...fadeUp}
          className="relative z-10 flex items-center justify-center gap-4 py-12 sm:py-16"
        >
          {slide === 2 ? (
            <button
              type="button"
              onClick={() => setSlide(1)}
              aria-label="Previous slide"
              title="Previous slide"
              className="flex size-[56px] items-center justify-center rounded-full border border-[#dde8d8] bg-white text-[#217a4b] shadow-[0_14px_30px_-10px_rgba(19,64,48,0.22)] transition-all hover:scale-105 hover:bg-[#eef5ea] sm:size-[64px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M19 12H5m6-6-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : (
            <a
              href="/#local-grocer"
              aria-label="Back to portfolio"
              title="Back to portfolio"
              className="flex size-[56px] items-center justify-center rounded-full border border-[#dde8d8] bg-white text-[#217a4b] shadow-[0_14px_30px_-10px_rgba(19,64,48,0.22)] transition-all hover:scale-105 hover:bg-[#eef5ea] sm:size-[64px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M19 12H5m6-6-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          )}

          {slide === 1 ? (
            <button
              type="button"
              onClick={() => setSlide(2)}
              aria-label="Next slide"
              title="Next slide"
              className="flex size-[56px] items-center justify-center rounded-full bg-[#217a4b] text-white shadow-[0_14px_30px_-10px_rgba(19,64,48,0.45)] transition-all hover:scale-105 hover:bg-[#134030] sm:size-[64px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : (
            <a
              href="/#first-show"
              aria-label="Next page"
              title="Next page"
              className="flex size-[56px] items-center justify-center rounded-full bg-[#217a4b] text-white shadow-[0_14px_30px_-10px_rgba(19,64,48,0.45)] transition-all hover:scale-105 hover:bg-[#134030] sm:size-[64px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          )}
        </motion.div>
      </div>
    </MotionConfig>
  );
}
