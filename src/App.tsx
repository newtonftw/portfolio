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
            {/* Introduction Hero */}
            <section
            className="relative bg-[#161224] border border-[#2a223d] rounded-[22px] sm:rounded-[30px] p-5 sm:p-10 lg:p-[48px]"
            data-node-id="11:200"
            data-name="Introduction"
          >
            <FigmaOrbit />
            <div
              className="flex flex-col lg:flex-row items-center justify-between gap-7 lg:gap-12"
              data-node-id="11:199"
            >
              <div
                className="flex flex-col gap-[14px] sm:gap-[17px] items-start w-full lg:w-[573px]"
                data-node-id="11:142"
              >
                <motion.p
                  className="font-bold leading-[22px] bg-gradient-to-r from-[#5c32a6] via-[#8b5cf6] to-[#5c32a6] bg-clip-text text-transparent text-[13px] sm:text-[15px] tracking-[2.1px] drop-shadow-[0_0_12px_rgba(139,92,246,0.55)]"
                  data-node-id="11:139"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: TEXT_EASE }}
                >
                  UI/UX DESIGNER
                </motion.p>

                <motion.div
                  className="font-bold bg-gradient-to-r from-white via-[#c084fc] to-[#8b5cf6] bg-clip-text text-transparent text-[40px] sm:text-7xl lg:text-[86px] tracking-[-1.8px] lg:tracking-[-5px] leading-[1.04] lg:leading-[85px] drop-shadow-[0_0_24px_rgba(139,92,246,0.45)]"
                  data-node-id="8:104"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: TEXT_EASE }}
                >
                  <p className="mb-0">I’m Indrajeet</p>
                  <p>Kumar</p>
                </motion.div>

                <motion.p
                  className="font-medium leading-[1.38] lg:leading-[33px] text-[#f5f3ff] text-lg sm:text-[24px] tracking-[-0.42px] drop-shadow-[0_0_16px_rgba(139,92,246,0.24)]"
                  data-node-id="11:439"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.35, ease: TEXT_EASE }}
                >
                  “A creative problem-solver bridging the gap between imagination and functional design.”
                </motion.p>

                <motion.p
                  className="font-normal leading-[1.55] lg:leading-[29px] text-[#b8b0cc] text-base sm:text-[19px] drop-shadow-[0_0_14px_rgba(139,92,246,0.18)]"
                  data-node-id="11:195"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.45, ease: TEXT_EASE }}
                >
                  A designer and visual thinker dedicated to crafting impactful digital experiences and brand identities. Blending creativity with strategy, I help turn unique ideas into thoughtful, user-centered designs. Let’s build something remarkable together.
                </motion.p>
              </div>

              <motion.div
                className="relative h-[260px] sm:h-[380px] lg:h-[432px] w-full lg:w-[500px] rounded-[32px] p-[10px] overflow-hidden shrink-0 shadow-[0_0_40px_-6px_rgba(139,92,246,0.5)]"
                data-node-id="8:102"
                data-name="Mountain portrait"
                style={{ transformOrigin: "50% 50%" }}
                initial={{ opacity: 0, x: 1.793, y: 120 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.3, ease: SECTION_EASE },
                  x: { duration: 0.9, delay: 0.15, ease: PORTRAIT_EASE },
                  y: { duration: 0.9, delay: 0.15, ease: PORTRAIT_EASE },
                }}
              >
                {/* One big moving AI-style multicolor gradient stroke */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[60%] rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg, #8b5cf6, #38bdf8, #34d399, #f472b6, #ffb020, #8b5cf6)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4.5, ease: "linear", repeat: Infinity }}
                />
                <img
                  alt="Mountain portrait"
                  className="relative z-10 size-full object-cover rounded-[22px] bg-[#eee7fb]"
                  src={imgMountainPortrait}
                />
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
              <p className="font-bold leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
                02 / PROCESS
              </p>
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