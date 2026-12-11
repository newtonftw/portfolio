import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import InteractiveBackground from "../components/InteractiveBackground";
import SiteNav from "../components/SiteNav";
import LocalGrocerCursor from "./LocalGrocerCursor";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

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
      <div className="flex-cursor relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#f6f9f4]">
        <InteractiveBackground palette="localgrocer" />
        <LocalGrocerCursor />
        <SiteNav active="local-grocer" base="/" theme="localgrocer" />

        {/* Both slides stacked in the remaining viewport below SiteNav; manual scrolling is locked */}
        <div className="relative z-10 flex-1 overflow-hidden">
          <motion.div
            animate={{ y: slide === 1 ? "0%" : "-50%" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex h-[200%] w-full flex-col"
          >
            {/* Slide 1 */}
            <section className="flex h-1/2 w-full shrink-0 flex-col justify-between overflow-hidden pt-4 sm:pt-8">
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[80px]">
              <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#217a4b] sm:text-[13px]">
                <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#91be44]" />
                Grocery · 02 / 04
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-[1.05] tracking-[-2px] text-[#134030] sm:mt-3 sm:text-6xl lg:text-[84px] lg:tracking-[-4px]">
                Local Grocer
              </h1>
              <p className="mt-2 max-w-[900px] text-[15px] leading-[24px] text-[#4a6358] sm:mt-4 sm:text-[19px] sm:leading-[28px]">
                A grocery delivery shopping app built around browsing and
                finding everyday staples.
              </p>
            </div>

            <div className="w-full flex-1 overflow-hidden flex items-center">
              <video
                src="/assets/local-grocer-slide-1.mp4"
                poster="/assets/local-grocer-slide-1.png"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Local Grocer first slide"
                className="block max-h-full w-full object-contain"
              />
            </div>
          </section>

            {/* Slide 2 */}
            <section className="flex h-1/2 w-full shrink-0 items-center justify-center overflow-hidden">
              <img
                src="/assets/local-grocer-slide-2.gif"
                alt="Local Grocer second slide"
                className="block max-h-full w-full object-contain"
                loading="eager"
                decoding="async"
              />
            </section>
          </motion.div>
        </div>

        {/* Fixed on-screen slide button: ↓ on Slide 1, ↑ on Slide 2 */}
        <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
          {slide === 1 ? (
            <button
              type="button"
              onClick={() => setSlide(2)}
              aria-label="Go down to second slide"
              title="Next slide"
              className="flex size-[56px] items-center justify-center rounded-full bg-[#217a4b] text-white shadow-[0_14px_30px_-10px_rgba(19,64,48,0.55)] transition-all hover:scale-105 hover:bg-[#134030] sm:size-[64px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 5v14m6-6-6 6-6-6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSlide(1)}
              aria-label="Go up to first slide"
              title="Previous slide"
              className="flex size-[56px] items-center justify-center rounded-full border border-[#dde8d8] bg-white text-[#217a4b] shadow-[0_14px_30px_-10px_rgba(19,64,48,0.35)] transition-all hover:scale-105 hover:bg-[#eef5ea] sm:size-[64px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 19V5m-6 6 6-6 6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
