import { motion, MotionConfig } from "motion/react";
import FigmaOrbit from "./components/FigmaOrbit";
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

const imgMountainPortrait = "/assets/7f5eb424f17deac5.png";
const imgHome = "/assets/cdab26dee30cfb9d.svg";

const TEXT_EASE: [number, number, number, number] = [0.279, 0, 0.231, 1];
const SECTION_EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];
const PORTRAIT_EASE: [number, number, number, number] = [0.817, -0.014, 0.592, 1];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="flex-cursor bg-[#0b0912] text-[#f5f3ff] relative min-h-screen w-full overflow-x-hidden"
        data-node-id="2:2"
        data-name="home"
      >
        <InteractiveBackground />
        <HomeCursor />
        {/* Radial background motion */}
        <div
          className="pointer-events-none fixed inset-0 opacity-40 overflow-hidden"
          data-node-id="12:2"
          data-name="Radial background motion"
        >
          <motion.div
            className="absolute inset-[-7.83%_-32.64%_33.17%_-32.64%]"
            data-node-id="12:3"
            style={{
              transformOrigin: "50% 50%",
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 2380 2158.6' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(69.12 0 0 81.43 729.2 1064.9)'><stop stop-color='rgba(118,80,175,0.83)' offset='0'/><stop stop-color='rgba(131,91,187,0.77)' offset='0.29'/><stop stop-color='rgba(146,107,199,0.51)' offset='0.55'/><stop stop-color='rgba(167,133,212,0.17)' offset='0.78'/><stop stop-color='rgba(167,133,212,0)' offset='1'/></radialGradient></defs></svg>\")",
            }}
            data-name="Drifting violet glow"
            initial={{ x: 0, y: 0 }}
            animate={{ x: [0, 320, 415, 0], y: [0, -145, 30, 0] }}
            transition={{
              duration: 10.5,
              times: [0, 0.3143, 0.6476, 1],
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
          <div
            className="absolute inset-0"
            data-node-id="12:4"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1440 2891' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(93.6 0 0 167.68 1281.6 1859.9)'><stop stop-color='rgba(244,233,253,0.75)' offset='0'/><stop stop-color='rgba(243,233,255,0.32)' offset='0.53'/><stop stop-color='rgba(243,233,255,0)' offset='1'/></radialGradient></defs></svg>\")",
            }}
            data-name="Soft lavender highlight"
          />
        </div>

        <img
          alt=""
          className="pointer-events-none fixed inset-0 block size-full object-cover opacity-50"
          src={imgHome}
        />

        {/* Navigation */}
        <SiteNav active="home" />

        {/* Main Content */}
        <main id="top" className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[80px] py-12 sm:py-20 lg:py-[96px] flex flex-col gap-24 sm:gap-32 lg:gap-[160px]">
          <div className="flex flex-col gap-10 sm:gap-14 lg:gap-16">
            {/* Introduction Hero — Editorial Bento Format */}
            <section
              className="relative flex flex-col gap-6 sm:gap-8 lg:gap-10"
              data-node-id="11:200"
              data-name="Introduction"
            >
              {/* Monumental display headline + role below */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <motion.h1
                  className="font-bold bg-gradient-to-r from-white via-[#e9d5ff] to-[#a78bfa] bg-clip-text text-transparent text-[46px] sm:text-7xl lg:text-[104px] tracking-[-2.4px] sm:tracking-[-4px] lg:tracking-[-5.5px] leading-[0.98] drop-shadow-[0_0_32px_rgba(139,92,246,0.38)]"
                  data-node-id="8:104"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.1, ease: TEXT_EASE }}
                >
                  I’m Indrajeet Kumar
                </motion.h1>

                <motion.p
                  className="font-bold text-[18px] sm:text-[24px] lg:text-[28px] tracking-[2.8px] uppercase bg-gradient-to-r from-[#a78bfa] via-[#c084fc] to-[#38bdf8] bg-clip-text text-transparent"
                  data-node-id="11:139"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: TEXT_EASE }}
                >
                  UI/UX Designer
                </motion.p>
              </div>

              {/* Asymmetric Bento Grid */}
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Wide Portrait Showcase Card */}
                <motion.div
                  data-star-target
                  className="relative lg:col-span-7 h-[320px] sm:h-[420px] lg:h-[470px] rounded-[28px] shadow-[0_24px_70px_-20px_rgba(139,92,246,0.45)]"
                  data-node-id="8:102"
                  data-name="Mountain portrait"
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    opacity: { duration: 0.65, delay: 0.25, ease: SECTION_EASE },
                    y: { duration: 0.85, delay: 0.18, ease: PORTRAIT_EASE },
                  }}
                >
                  <FigmaOrbit indices={[0, 5, 10, 11]} growEveryMs={2200} />
                  <div className="relative size-full rounded-[28px] p-[6px] overflow-hidden">
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-[60%] rounded-full"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #8b5cf6, #38bdf8, #34d399, #f472b6, #ffb020, #8b5cf6)",
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, ease: "linear", repeat: Infinity }}
                    />
                    <div className="relative z-10 size-full overflow-hidden rounded-[22px] bg-[#161224]">
                      <img
                        alt="Mountain portrait"
                        className="size-full object-cover"
                        src={imgMountainPortrait}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0b0912]/90 via-[#0b0912]/45 to-transparent"
                      />
                      <p
                        className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-6 max-w-[540px] font-medium leading-[1.35] text-[#f5f3ff] text-[15.5px] sm:text-[19px] tracking-[-0.2px]"
                        data-node-id="11:439"
                      >
                        “A creative problem-solver bridging the gap between imagination and functional design.”
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Right stacked info & stats column */}
                <div className="lg:col-span-5 flex flex-col gap-10 lg:gap-12">
                  <motion.div
                    data-star-target
                    className="relative flex flex-1 flex-col justify-between gap-6 rounded-[28px] border border-[#2a223d] bg-[#161224]/90 p-6 sm:p-8 backdrop-blur-md"
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: SECTION_EASE }}
                  >
                    <FigmaOrbit indices={[1, 2, 3, 4]} growEveryMs={2500} />
                    <p
                      className="font-normal leading-[1.6] text-[#d4cde8] text-[16px] sm:text-[18px]"
                      data-node-id="11:195"
                    >
                      A designer and visual thinker dedicated to crafting impactful digital experiences and brand identities. Blending creativity with strategy, I help turn unique ideas into thoughtful, user-centered designs.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href="#work"
                        className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ff] px-5 py-2.5 text-[14px] font-bold text-[#110d1c] transition-transform hover:scale-[1.03]"
                      >
                        Explore work ↓
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-white/15"
                      >
                        Say hi →
                      </a>
                    </div>
                  </motion.div>

                  {/* Two compact stat cards */}
                  <div className="relative grid grid-cols-2 gap-5">
                    <FigmaOrbit indices={[6, 7, 8, 9]} growEveryMs={2800} />
                    <motion.div
                      data-star-target
                      className="flex flex-col justify-between rounded-[24px] border border-[#2a223d] bg-[#161224]/90 p-5 sm:p-6"
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.38, ease: SECTION_EASE }}
                    >
                      <span className="text-[36px] sm:text-[42px] font-bold leading-none tracking-[-0.04em] text-[#c084fc]">
                        06
                      </span>
                      <span className="mt-2 text-[13px] font-medium text-[#b8b0cc]">
                        Case studies shipped
                      </span>
                    </motion.div>

                    <motion.div
                      data-star-target
                      className="flex flex-col justify-between rounded-[24px] border border-[#2a223d] bg-[#161224]/90 p-5 sm:p-6"
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.44, ease: SECTION_EASE }}
                    >
                      <span className="text-[36px] sm:text-[42px] font-bold leading-none tracking-[-0.04em] text-[#38bdf8]">
                        B.Des
                      </span>
                      <span className="mt-2 text-[13px] font-medium text-[#b8b0cc]">
                        Product &amp; Industrial · LPU
                      </span>
                    </motion.div>
                  </div>
                </div>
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