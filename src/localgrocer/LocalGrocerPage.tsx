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

const card =
  "overflow-hidden rounded-[18px] border border-[#dde8d8] bg-white shadow-[0_24px_60px_-24px_rgba(19,64,48,0.18)] sm:rounded-[22px]";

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

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12 lg:px-[80px] lg:pt-20">
          <motion.section {...fadeUp} className="max-w-[900px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#217a4b] sm:text-[13px]">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#91be44]" />
              Grocery · 02 / 04
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-[#134030] sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
              Local Grocer
            </h1>
            <p className="mt-4 text-[16px] leading-[26px] text-[#4a6358] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
              A grocery delivery shopping concept built around browsing and
              finding everyday staples.
            </p>
          </motion.section>

          {/* Brand assets */}
          <motion.section
            {...fadeUp}
            className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3 lg:mt-16"
          >
            <figure className={`${card} flex flex-col`}>
              <div className="flex flex-1 items-center justify-center bg-[#eef5ea] p-8 sm:p-10">
                <img
                  src="/assets/localgrocer/logo-stacked.png"
                  alt="Local Grocer stacked logo"
                  width={720}
                  height={449}
                  className="block h-auto w-full max-w-[280px]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="px-5 py-4 text-[14px] font-bold text-[#134030]">
                Logo
              </figcaption>
            </figure>

            <figure className={`${card} flex flex-col`}>
              <div className="flex flex-1 items-center justify-center bg-[#eef5ea] p-8 sm:p-10">
                <img
                  src="/assets/localgrocer/app-icon.png"
                  alt="Local Grocer app icon"
                  width={320}
                  height={320}
                  className="block h-auto w-full max-w-[200px]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="px-5 py-4 text-[14px] font-bold text-[#134030]">
                App icon
              </figcaption>
            </figure>

            <figure className={`${card} flex flex-col`}>
              <div className="flex flex-1 items-center justify-center bg-[#eef5ea] p-8 sm:p-10">
                <img
                  src="/assets/localgrocer/brand-badge.png"
                  alt="Local Grocer brand badge"
                  width={330}
                  height={90}
                  className="block h-auto w-full max-w-[300px]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="px-5 py-4 text-[14px] font-bold text-[#134030]">
                Brand badge
              </figcaption>
            </figure>
          </motion.section>

          <motion.div {...fadeUp} className="mt-10 sm:mt-16">
            <a
              href="/#local-grocer"
              className="inline-flex items-center rounded-[100px] bg-[#217a4b] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#134030]"
            >
              ← See more projects
            </a>
          </motion.div>
        </main>
      </div>
    </MotionConfig>
  );
}
