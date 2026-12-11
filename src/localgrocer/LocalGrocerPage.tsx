import { useEffect } from "react";
import { motion, MotionConfig } from "motion/react";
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

        {/* First slide — edge-to-edge MP4 */}
        <motion.section {...fadeUp} className="relative z-10 w-full">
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
        </motion.section>

        {/* Second slide — edge-to-edge GIF */}
        <motion.section {...fadeUp} className="relative z-10 w-full">
          <img
            src="/assets/local-grocer-slide-2.gif"
            alt="Local Grocer second slide"
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </motion.section>

        {/* Third slide — edge-to-edge GIF */}
        <motion.section {...fadeUp} className="relative z-10 w-full">
          <img
            src="/assets/local-grocer-slide-3.gif"
            alt="Local Grocer third slide"
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </motion.section>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px]">
          <a
            href="/#local-grocer"
            className="inline-flex items-center rounded-[100px] bg-[#217a4b] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#134030]"
          >
            ← See more projects
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
