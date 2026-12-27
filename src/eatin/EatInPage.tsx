import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.55, ease: EASE },
};

const SLIDES = [1, 2, 3, 4, 5, 6] as const;
const EXTENSIONS = ["png", "jpg", "webp", "gif"] as const;

function SlideImage({ num }: { num: number }) {
  const [extIndex, setExtIndex] = useState(0);
  const ext = EXTENSIONS[extIndex];

  return (
    <motion.section {...fadeUp} className="relative z-10 w-full">
      <img
        src={`/assets/eatin-slide-${num}.${ext}`}
        alt={`EatIn slide ${num}`}
        className="block h-auto w-full"
        loading={num === 1 ? "eager" : "lazy"}
        decoding="async"
        onError={() => {
          if (extIndex < EXTENSIONS.length - 1) {
            setExtIndex(extIndex + 1);
          }
        }}
      />
    </motion.section>
  );
}

export default function EatInPage() {
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#151823";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#151823] text-[#f3ecdc]">
        {/* Subtle warm amber POS ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(60% 45% at 88% 12%, rgba(229,154,46,0.16) 0%, transparent 70%), radial-gradient(50% 45% at 10% 72%, rgba(243,236,220,0.06) 0%, transparent 70%)",
          }}
        />

        <BackToTop />
        <SiteNav active="eatin" base="/" theme="eatin" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-[80px] lg:pt-20">
          <motion.section {...fadeUp} className="max-w-[900px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#e59a2e] sm:text-[13px]">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#e59a2e]" />
              Point of Sale · 07 / 07
            </p>
            <h1 className="mt-5">
              <img
                src="/assets/eatin-logo.png"
                alt="EatIn — Point of Sale"
                className="h-auto w-full max-w-[300px] select-none"
              />
            </h1>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[26px] text-[#b4bcc9] sm:text-[20px] sm:leading-[30px]">
              A restaurant point-of-sale experience designed to keep table service, ordering, and billing fast and effortless.
            </p>
          </motion.section>
        </main>

        {/* Slides 1–6 — edge-to-edge (.png, .jpg, .webp, or .gif), replace in public/assets/ on GitHub */}
        {SLIDES.map((num) => (
          <SlideImage key={num} num={num} />
        ))}

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-12 px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px]">
          <div>
            <a
              href="/#eatin"
              className="inline-flex items-center rounded-full bg-[#e59a2e] px-6 py-3 text-[15px] font-bold text-[#151823] transition-colors hover:bg-[#f0b152]"
            >
              ← See more projects
            </a>
          </div>
          <ContactSection theme="eatin" />
        </div>

        <SiteFooter theme="eatin" />
      </div>
    </MotionConfig>
  );
}
