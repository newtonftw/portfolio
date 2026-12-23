import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";
import HealthEaseCursor from "./HealthEaseCursor";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: EASE },
};

export default function HealthEasePage() {
  const [ext, setExt] = useState<"png" | "gif">("png");

  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#f4f7fc";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-cursor min-h-screen w-full overflow-x-hidden bg-[#f4f7fc]">
        <HealthEaseCursor />
        <BackToTop variant="green" />
        <SiteNav active="healthease" base="/" theme="healthease" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-[80px] lg:pt-20">
          <motion.section {...fadeUp} className="max-w-[900px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#3f6ac2] sm:text-[13px]">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#3f6ac2]" />
              Healthcare · 04 / 06
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-[#172554] sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
              HealthEase
            </h1>
            <p className="mt-4 text-[16px] leading-[26px] text-[#475569] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
              A healthcare product concept focused on accessible, calm patient
              experiences.
            </p>
          </motion.section>
        </main>

        {/* Single edge-to-edge slide at full natural height */}
        <motion.section {...fadeUp} className="relative z-10 w-full">
          <img
            src={`/assets/healthease-slide-1.${ext}`}
            alt="HealthEase case study"
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
            onError={() => {
              if (ext === "png") setExt("gif");
            }}
          />
        </motion.section>

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-12 px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px]">
          <div>
            <a
              href="/#healthease"
              className="inline-flex items-center rounded-[100px] bg-[#3f6ac2] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#1e3a8a]"
            >
              ← See more projects
            </a>
          </div>
          <ContactSection theme="healthease" />
        </div>
        <SiteFooter theme="healthease" />
      </div>
    </MotionConfig>
  );
}
