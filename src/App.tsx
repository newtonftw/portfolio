import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import ContactSection from "./components/ContactSection";
import DesignProcess from "./components/DesignProcess";
import HeroPlayground from "./components/HeroPlayground";
import SelectedWork from "./components/SelectedWork";
import SiteFooter from "./components/SiteFooter";
import { EducationSection, ExperienceSection } from "./components/CvSections";
import HomeCursor from "./components/HomeCursor";
import InteractiveBackground from "./components/InteractiveBackground";
import LoadingScreen from "./components/LoadingScreen";
import SiteNav from "./components/SiteNav";

const HERO_PHOTOS = [
  { src: "/assets/7f5eb424f17deac5.png", alt: "Indrajeet Kumar — mountain portrait", position: "object-center" },
  { src: "/assets/hero-swap-1.jpg", alt: "Indrajeet Kumar — snow peaks & bike", position: "object-[50%_40%]" },
  { src: "/assets/hero-swap-2.jpg", alt: "Indrajeet Kumar — waterfall & rainbow", position: "object-[50%_62%]" },
] as const;

const TEXT_EASE: [number, number, number, number] = [0.279, 0, 0.231, 1];
const SECTION_EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];
const PORTRAIT_EASE: [number, number, number, number] = [0.817, -0.014, 0.592, 1];

export default function App() {
  const [heroIdx, setHeroIdx] = useState(0);
  const currentHero = HERO_PHOTOS[heroIdx];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_PHOTOS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="flex-cursor bg-[#0b0912] text-[#f5f3ff] relative min-h-[100dvh] w-full overflow-x-clip"
        data-node-id="2:2"
        data-name="home"
      >
        <InteractiveBackground />
        <HomeCursor />
        {/* Soft dark-tuned ambient violet glow (scales cleanly on mobile & desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          data-node-id="12:2"
          data-name="Radial background motion"
        >
          <motion.div
            className="absolute -inset-16 opacity-65 will-change-transform md:blur-3xl"
            style={{
              background:
                "radial-gradient(65% 50% at 20% 18%, rgba(118,80,175,0.48) 0%, rgba(92,50,166,0.16) 45%, transparent 72%)",
            }}
            initial={{ x: 0, y: 0 }}
            animate={{ x: [0, 32, -16, 0], y: [0, 24, -18, 0] }}
            transition={{
              duration: 14,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
          <motion.div
            className="absolute -inset-16 opacity-55 will-change-transform md:blur-3xl"
            style={{
              background:
                "radial-gradient(60% 48% at 82% 72%, rgba(139,92,246,0.38) 0%, rgba(56,189,248,0.14) 45%, transparent 72%)",
            }}
            initial={{ x: 0, y: 0 }}
            animate={{ x: [0, -28, 18, 0], y: [0, -22, 16, 0] }}
            transition={{
              duration: 16,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>

        {/* Navigation */}
        <SiteNav active="home" />

        {/* Main Content */}
        <main id="top" className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[80px] py-12 sm:py-20 lg:py-[96px] flex flex-col gap-24 sm:gap-32 lg:gap-[160px]">
          <div className="flex flex-col gap-10 sm:gap-14 lg:gap-16">
            {/* Introduction Hero — Mobile Story-Cover Format + Desktop Editorial Format */}
            <section
              className="relative"
              data-node-id="11:200"
              data-name="Introduction"
            >
              {/* MOBILE INTRO (distinct poster/story-cover layout) */}
              <div className="flex flex-col gap-5 lg:hidden">
                <motion.div
                  data-star-target
                  onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_PHOTOS.length)}
                  role="button"
                  tabIndex={0}
                  aria-label="Swap hero photo"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setHeroIdx((prev) => (prev + 1) % HERO_PHOTOS.length);
                    }
                  }}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: SECTION_EASE }}
                  className="relative h-[430px] sm:h-[490px] w-full cursor-pointer overflow-hidden rounded-[26px] border border-white/15 bg-[#161224] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.8)]"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`mobile-${currentHero.src}`}
                      alt={currentHero.alt}
                      className={`absolute inset-0 size-full object-cover ${currentHero.position}`}
                      src={currentHero.src}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    />
                  </AnimatePresence>

                  {/* Top story-style progress bars */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-4 z-10 flex gap-1.5"
                  >
                    {HERO_PHOTOS.map((photo, idx) => (
                      <span
                        key={photo.src}
                        className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30"
                      >
                        <span
                          className={`block h-full rounded-full bg-white transition-all duration-300 ${
                            idx === heroIdx ? "w-full" : idx < heroIdx ? "w-full opacity-75" : "w-0"
                          }`}
                        />
                      </span>
                    ))}
                  </div>

                  {/* Dark bottom scrim with headline overlaid on portrait */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0b0912] via-[#0b0912]/65 to-transparent"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-7">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c4b5fd]">
                      UI/UX Designer
                    </p>
                    <h1 className="mt-1.5 text-[38px] sm:text-[50px] font-bold leading-[1.02] tracking-[-0.04em] text-[#f8f7fc]">
                      Indrajeet Kumar
                    </h1>
                    <p className="mt-2 max-w-[320px] text-[14px] leading-[1.45] text-[#e2dcf2]">
                      Bridging imagination and functional design across products &amp; brand.
                    </p>
                  </div>
                </motion.div>

                <p className="px-1 text-[14.5px] leading-[1.6] text-[#a69ebe]">
                  I turn complex user problems into clear interfaces — from research and scalable Figma systems to interactive front-end prototypes.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="#work"
                    className="group relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#f8f7fc] px-4 py-3 text-[13.5px] font-semibold text-[#0b0912]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#a78bfa] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">View work →</span>
                  </a>
                  <a
                    href="/Indrajeet-Kumar-CV.pdf"
                    download="Indrajeet-Kumar-CV.pdf"
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/[0.05] px-4 py-3 text-[13.5px] font-semibold text-[#f5f3ff]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#f8f7fc] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">Download CV</span>
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-[20px] border border-white/10 bg-[#141021]/90 p-4 text-center">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[20px] font-bold tracking-[-0.03em] text-[#f8f7fc]">06</span>
                    <span className="text-[11px] text-[#9b93b3]">Case studies</span>
                  </div>
                  <div className="flex flex-col gap-0.5 border-x border-white/10">
                    <span className="text-[20px] font-bold tracking-[-0.03em] text-[#f8f7fc]">B.Des</span>
                    <span className="text-[11px] text-[#9b93b3]">LPU · 2026</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[20px] font-bold tracking-[-0.03em] text-[#f8f7fc]">UI→Code</span>
                    <span className="text-[11px] text-[#9b93b3]">Figma &amp; React</span>
                  </div>
                </div>
              </div>

              {/* DESKTOP INTRO (unchanged clean editorial 2-column layout) */}
              <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
              {/* Left Column: Typography, Bio, CTAs & Credentials */}
              <div className="flex flex-col gap-7 lg:col-span-6">
                <motion.div
                  className="flex flex-col gap-4"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: TEXT_EASE }}
                >
                  <p
                    className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#a78bfa]"
                    data-node-id="11:139"
                  >
                    UI/UX Designer
                  </p>

                  <h1
                    className="font-bold text-[#f8f7fc] text-[44px] sm:text-[64px] lg:text-[78px] tracking-[-0.045em] leading-[1.02]"
                    data-node-id="8:104"
                  >
                    Indrajeet Kumar
                  </h1>

                  <p
                    className="max-w-[500px] text-[18px] sm:text-[21px] font-medium leading-[1.45] tracking-[-0.015em] text-[#d6d0e6]"
                    data-node-id="11:439"
                  >
                    Bridging imagination and functional design across digital products, design systems, and brand identities.
                  </p>

                  <p
                    className="max-w-[490px] text-[15px] sm:text-[16px] leading-[1.65] text-[#9b93b3]"
                    data-node-id="11:195"
                  >
                    I turn complex user problems into clear, thoughtful interfaces—from early research and scalable Figma systems to interactive front-end prototypes.
                  </p>
                </motion.div>

                <motion.div
                  className="flex flex-wrap items-center gap-3"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.14, ease: TEXT_EASE }}
                >
                  <a
                    href="#work"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#f8f7fc] px-6 py-3 text-[14px] font-semibold text-[#0b0912] transition-shadow duration-300 hover:shadow-[0_0_26px_rgba(167,139,250,0.45)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#a78bfa] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">View selected work</span>
                    <span
                      aria-hidden="true"
                      className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href="/Indrajeet-Kumar-CV.pdf"
                    download="Indrajeet-Kumar-CV.pdf"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-[14px] font-semibold text-[#f5f3ff] transition-colors duration-300 hover:border-[#f8f7fc] hover:text-[#0b0912]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#f8f7fc] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">Download CV</span>
                  </a>
                </motion.div>

                {/* Restrained hairline credentials strip */}
                <motion.div
                  className="mt-2 grid grid-cols-3 gap-4 border-t border-white/10 pt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: TEXT_EASE }}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.03em] text-[#f8f7fc]">
                      06
                    </span>
                    <span className="text-[12px] text-[#9b93b3]">Case studies</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.03em] text-[#f8f7fc]">
                      B.Des
                    </span>
                    <span className="text-[12px] text-[#9b93b3]">LPU · 2026</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.03em] text-[#f8f7fc]">
                      UI → Code
                    </span>
                    <span className="text-[12px] text-[#9b93b3]">Figma &amp; React</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Clean Editorial Portrait Frame (click/tap to swap photos) */}
              <motion.div
                data-star-target
                className="relative lg:col-span-6 cursor-pointer overflow-hidden rounded-[24px] border border-white/12 bg-[#161224] shadow-[0_30px_80px_-28px_rgba(0,0,0,0.75)]"
                data-node-id="8:102"
                data-name="Mountain portrait"
                onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_PHOTOS.length)}
                role="button"
                tabIndex={0}
                aria-label="Swap hero photo"
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setHeroIdx((prev) => (prev + 1) % HERO_PHOTOS.length);
                  }
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.16, ease: SECTION_EASE },
                  y: { duration: 0.85, delay: 0.16, ease: PORTRAIT_EASE },
                }}
              >
                <div className="relative h-[340px] sm:h-[440px] lg:h-[520px] w-full">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentHero.src}
                      alt={currentHero.alt}
                      className={`absolute inset-0 size-full object-cover ${currentHero.position}`}
                      src={currentHero.src}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    />
                  </AnimatePresence>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0912]/80 via-[#0b0912]/25 to-transparent"
                  />
                  <div className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-3 text-[12px] font-medium text-white/85">
                    <span>Product &amp; UI/UX Designer</span>
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {HERO_PHOTOS.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setHeroIdx(idx)}
                          aria-label={`Show hero photo ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            heroIdx === idx
                              ? "w-5 bg-white"
                              : "w-1.5 bg-white/40 hover:bg-white/70"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
              </div>
            </section>

            <HeroPlayground />
          </div>

          {/* Selected Work */}
          <SelectedWork />

          {/* Design Approach */}
          <section className="flex flex-col gap-8 lg:gap-[56px]" data-node-id="14:3" data-name="Design approach">
            <div className="bg-[#2a223d] h-px w-full" data-node-id="14:50" />

            <motion.div
              className="flex flex-col gap-[10px]"
              data-node-id="14:51"
              data-name="Section heading"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: SECTION_EASE }}
            >
              <h2 className="font-bold leading-[1.15] lg:leading-[77px] text-[#f5f3ff] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
                How I design
              </h2>
            </motion.div>

            <DesignProcess />
          </section>

          {/* Work experience & education (from CV) */}
          <ExperienceSection />
          <EducationSection />

          {/* Contact Invitation */}
          <ContactSection theme="portfolio" />

        </main>
        <SiteFooter theme="portfolio" />
      </div>
      <LoadingScreen />
    </MotionConfig>
  );
}