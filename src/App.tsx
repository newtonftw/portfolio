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
        className="flex-cursor bg-[#0e0d0b] text-[#f4f1ea] relative min-h-[100dvh] w-full overflow-x-clip"
        data-node-id="2:2"
        data-name="home"
      >
        <InteractiveBackground />
        <HomeCursor />

        {/* Navigation */}
        <SiteNav active="home" />

        {/* Main Content */}
        <main id="top" className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[80px] py-10 sm:py-16 lg:py-[72px] flex flex-col gap-28 sm:gap-36 lg:gap-[180px]">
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
                  className="relative h-[430px] sm:h-[490px] w-full cursor-pointer overflow-hidden rounded-none border border-[#f4f1ea]/15 bg-[#141210]"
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
                      Product UI, Figma design systems, and brand work.
                    </p>
                  </div>
                </motion.div>

                <p className="px-1 text-[14.5px] leading-[1.6] text-[#9e978c]">
                  I design interfaces from research through Figma systems and working front-end prototypes.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="#work"
                    className="group relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-none bg-[#f4f1ea] px-4 py-3 text-[13.5px] font-medium text-[#0e0d0b]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#c89b54] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">View work →</span>
                  </a>
                  <a
                    href="/Indrajeet-Kumar-CV.pdf"
                    download="Indrajeet-Kumar-CV.pdf"
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-none border border-[#f4f1ea]/25 bg-transparent px-4 py-3 text-[13.5px] font-medium text-[#f4f1ea] transition-colors duration-300 hover:border-[#f4f1ea] hover:text-[#0e0d0b]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#f4f1ea] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">Download CV</span>
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-2 border-y border-[#f4f1ea]/12 py-4 text-center">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[20px] font-medium tracking-[-0.02em] text-[#f4f1ea]">07</span>
                    <span className="text-[11px] text-[#9e978c]">Case studies</span>
                  </div>
                  <div className="flex flex-col gap-0.5 border-x border-[#f4f1ea]/12">
                    <span className="text-[20px] font-medium tracking-[-0.02em] text-[#f4f1ea]">B.Des</span>
                    <span className="text-[11px] text-[#9e978c]">LPU · 2026</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[20px] font-medium tracking-[-0.02em] text-[#f4f1ea]">UI→Code</span>
                    <span className="text-[11px] text-[#9e978c]">Figma &amp; React</span>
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
                    className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#c89b54]"
                    data-node-id="11:139"
                  >
                    UI/UX Designer
                  </p>

                  <h1
                    className="font-medium text-[#f4f1ea] text-[56px] sm:text-[76px] lg:text-[92px] tracking-[-0.03em] leading-[0.94]"
                    data-node-id="8:104"
                  >
                    Indrajeet Kumar
                  </h1>

                  <p
                    className="max-w-[44ch] text-[18px] sm:text-[20px] font-normal leading-[1.45] text-[#e5dfd4]"
                    data-node-id="11:439"
                  >
                    Product UI, Figma design systems, and brand identities.
                  </p>

                  <p
                    className="max-w-[46ch] text-[15px] leading-[1.7] text-[#9e978c]"
                    data-node-id="11:195"
                  >
                    I work from early research and Figma systems through to interactive front-end prototypes in React.
                  </p>
                </motion.div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-none bg-[#f4f1ea] px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] text-[#0e0d0b]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#c89b54] transition-transform duration-300 ease-out group-hover:translate-x-0"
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
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-none border border-[#f4f1ea]/25 bg-transparent px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] text-[#f4f1ea] transition-colors duration-300 hover:border-[#f4f1ea] hover:text-[#0e0d0b]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -translate-x-full -skew-x-12 bg-[#f4f1ea] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10">Download CV</span>
                  </a>
                </div>

                {/* Restrained hairline credentials strip */}
                <div className="mt-4 grid grid-cols-3 gap-4 border-t border-[#f4f1ea]/15 pt-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#f4f1ea]">
                      07
                    </span>
                    <span className="text-[12px] text-[#9e978c]">Case studies</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#f4f1ea]">
                      B.Des
                    </span>
                    <span className="text-[12px] text-[#9e978c]">LPU · 2026</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#f4f1ea]">
                      UI → Code
                    </span>
                    <span className="text-[12px] text-[#9e978c]">Figma &amp; React</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Editorial Portrait Frame (click/tap to swap photos) */}
              <motion.div
                data-star-target
                className="relative lg:col-span-6 cursor-pointer overflow-hidden rounded-none border border-[#f4f1ea]/12 bg-[#141210]"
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