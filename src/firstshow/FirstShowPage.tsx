import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";
import FirstShowCursor from "./FirstShowCursor";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: EASE },
};

const SLIDES = Array.from({ length: 22 }, (_, i) => i + 1);

function SlideImage({ num }: { num: number }) {
  const [ext, setExt] = useState<"gif" | "png">("gif");
  return (
    <motion.section {...fadeUp} className="relative z-10 w-full">
      <img
        src={`/assets/first-show-slide-${num}.${ext}`}
        alt={`First Show slide ${num}`}
        className="block h-auto w-full"
        loading="lazy"
        decoding="async"
        onError={() => {
          if (ext === "gif") setExt("png");
        }}
      />
    </motion.section>
  );
}

export default function FirstShowPage() {
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#191816";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-cursor min-h-screen w-full overflow-x-hidden bg-[#191816]">
        <FirstShowCursor />
        <BackToTop variant="green" />
        <SiteNav active="first-show" base="/" theme="firstshow" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-[80px] lg:pt-20">
          <motion.section {...fadeUp} className="max-w-[900px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#4ade5a] sm:text-[13px]">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#4ade5a]" />
              Entertainment · 03 / 06
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-white sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
              First Show
            </h1>
            <a
              href="https://first-show-flame.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-[100px] bg-[#4ade5a] px-4 py-2 text-[14px] font-bold text-[#191816] transition-colors hover:bg-[#22c55e]"
            >
              <span>Live Prototype</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-4 text-[16px] leading-[26px] text-[#a9b2a9] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
              A moviegoing app for discovering films, comparing showtimes and
              booking tickets.
            </p>
          </motion.section>
        </main>

        {/* Slides 1–22 — edge-to-edge (.gif or .png) */}
        {SLIDES.map((num) => (
          <SlideImage key={num} num={num} />
        ))}

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px] flex flex-col gap-12">
          <div>
            <a
              href="/#first-show"
              className="inline-flex items-center rounded-[100px] bg-[#4ade5a] px-[22px] py-[13px] text-[15px] font-bold text-[#191816] transition-colors hover:bg-[#22c55e]"
            >
              ← See more projects
            </a>
          </div>
          <ContactSection theme="firstshow" />
        </div>
        <SiteFooter theme="firstshow" />
      </div>
    </MotionConfig>
  );
}
