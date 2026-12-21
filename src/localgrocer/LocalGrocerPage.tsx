import { useEffect } from "react";
import { motion, MotionConfig } from "motion/react";
import InteractiveBackground from "../components/InteractiveBackground";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import LocalGrocerCursor from "./LocalGrocerCursor";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const IMAGE_SLIDES = [
  { src: "/assets/local-grocer-slide-2.gif", alt: "Local Grocer slide 2" },
  { src: "/assets/local-grocer-slide-3.gif", alt: "Local Grocer slide 3" },
  { src: "/assets/local-grocer-slide-4.gif", alt: "Local Grocer slide 4" },
  { src: "/assets/local-grocer-slide-5.png", alt: "Local Grocer slide 5" },
  { src: "/assets/local-grocer-slide-6.png", alt: "Local Grocer slide 6" },
  { src: "/assets/local-grocer-slide-7.gif", alt: "Local Grocer slide 7" },
  { src: "/assets/local-grocer-slide-8.gif", alt: "Local Grocer slide 8" },
  { src: "/assets/local-grocer-slide-9.png", alt: "Local Grocer slide 9" },
  { src: "/assets/local-grocer-slide-10.png", alt: "Local Grocer slide 10" },
  { src: "/assets/local-grocer-slide-11.png", alt: "Local Grocer slide 11" },
  { src: "/assets/local-grocer-slide-12.png", alt: "Local Grocer slide 12" },
  { src: "/assets/local-grocer-slide-13.gif", alt: "Local Grocer slide 13" },
] as const;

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
              Grocery · 02 / 05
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

        {/* Slides 2–13 — edge-to-edge */}
        {IMAGE_SLIDES.map((slide) => (
          <motion.section key={slide.src} {...fadeUp} className="relative z-10 w-full">
            <img
              src={slide.src}
              alt={slide.alt}
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </motion.section>
        ))}

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px] flex flex-col gap-12">
          {/* Interactive Prototype */}
          <motion.section {...fadeUp} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#217a4b] sm:text-[13px]">
                  Interactive Prototype
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-[-0.6px] text-[#134030] sm:text-3xl">
                  Explore local shops · LocalGrocer
                </h2>
              </div>
              <a
                href="https://newtonftw.github.io/local-grocer/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-[100px] border border-[#217a4b]/30 bg-white px-5 py-2.5 text-[14px] font-bold text-[#134030] transition-colors hover:bg-[#e8f0e3]"
              >
                Open in new tab ↗
              </a>
            </div>
            <div className="overflow-hidden rounded-[22px] border border-[#dde8d8] bg-white shadow-[0_14px_30px_-14px_rgba(19,64,48,0.18)]">
              <iframe
                src="https://newtonftw.github.io/local-grocer/"
                title="LocalGrocer Interactive Prototype"
                className="h-[640px] w-full sm:h-[760px]"
                loading="lazy"
              />
            </div>
          </motion.section>

          <div>
            <a
              href="/#local-grocer"
              className="inline-flex items-center rounded-[100px] bg-[#217a4b] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#134030]"
            >
              ← See more projects
            </a>
          </div>
          <ContactSection theme="localgrocer" />
        </div>
      </div>
    </MotionConfig>
  );
}
