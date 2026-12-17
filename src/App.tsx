import { motion, MotionConfig } from "motion/react";
import FigmaOrbit from "./components/FigmaOrbit";
import ContactSection from "./components/ContactSection";
import { EducationSection, ExperienceSection } from "./components/CvSections";
import HomeCursor from "./components/HomeCursor";
import InteractiveBackground from "./components/InteractiveBackground";
import LoadingScreen from "./components/LoadingScreen";
import SiteNav from "./components/SiteNav";

const imgMountainPortrait = "/assets/7f5eb424f17deac5.png";
const imgProjectArtwork = "/assets/f4cc309d460c7531.png";
const imgProjectArtwork1 = "/assets/391bbf2d4dd807e4.png";
const imgProjectArtwork2 = "/assets/f8a90ab42655f1f9.png";
const imgProjectArtwork3 = "/assets/814d31caf332c4e3.png";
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
                  className="font-bold bg-gradient-to-r from-[#20182d] via-[#5c32a6] to-[#8b5cf6] bg-clip-text text-transparent text-[40px] sm:text-7xl lg:text-[86px] tracking-[-1.8px] lg:tracking-[-5px] leading-[1.04] lg:leading-[85px] drop-shadow-[0_0_24px_rgba(139,92,246,0.45)]"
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

          {/* Selected Work */}
          <section className="flex flex-col gap-8 lg:gap-[56px]" data-node-id="14:2" data-name="Selected work">
            <div className="bg-[#2a223d] h-px w-full" data-node-id="14:6" />

            <motion.div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              data-node-id="14:7"
              data-name="Section heading"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: SECTION_EASE }}
            >
              <div className="flex flex-col font-bold gap-[8px]" data-node-id="14:8">
                <p className="leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
                  01 / PORTFOLIO
                </p>
                <h2 className="leading-[1.1] lg:leading-[70px] text-[#f5f3ff] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
                  Selected work
                </h2>
              </div>
              <p className="font-medium leading-[25px] text-[#b8b0cc] text-[18px]">
                Five case studies
              </p>
            </motion.div>

            {/* Project Row One */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10"
              data-node-id="14:12"
              data-name="Project row one"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                opacity: { duration: 0.55, ease: SECTION_EASE },
                y: { duration: 0.6, ease: "easeOut" },
              }}
            >
              {/* Flex */}
              <div className="relative rounded-[22px] overflow-hidden shadow-[0_14px_30px_-14px_rgba(32,24,45,0.22)]">
                <article
                  id="flex"
                  className="relative z-10 h-full bg-[#f7f7f7] flex flex-col overflow-hidden rounded-[22px]"
                  data-node-id="14:13"
                >
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(122.029deg, rgb(225, 208, 255) 0%, rgb(180, 154, 242) 100%)",
                    }}
                  />
                  <a href="/flex/" aria-label="Open Flex case study" className="absolute inset-0 z-10" />
                  <img
                    alt="Flex SaaS Dashboard"
                    className="absolute inset-0 size-full object-cover"
                    src={imgProjectArtwork}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#145aaf] text-[13px] tracking-[1.65px]">
                    <span className="uppercase">SaaS Dashboard</span>
                    <span>01 / 05</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#282828] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    <a href="/flex/" className="hover:text-[#145aaf] transition-colors">
                      Flex
                    </a>
                  </h3>
                  <p className="font-normal leading-[24px] text-[#6a6a6a] text-[16px] sm:text-[18px]">
                    A B2B SaaS operational command center and analytics dashboard unifying CRM, invoicing, project tracking, and resource planning into one modular workspace.
                  </p>
                </div>
                </article>
              </div>

              {/* Local Grocer */}
              <div className="relative rounded-[22px] overflow-hidden shadow-[0_14px_30px_-14px_rgba(32,24,45,0.22)]">
                <article
                  id="local-grocer"
                  className="relative z-10 h-full bg-[#f1f7ee] flex flex-col overflow-hidden rounded-[22px]"
                  data-node-id="14:22"
                >
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <a href="/localgrocer/" aria-label="Open Local Grocer case study" className="absolute inset-0 z-10" />
                  <img
                    alt="Local Grocer"
                    className="size-full object-cover"
                    src={imgProjectArtwork1}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#217a4b] text-[13px] tracking-[1.65px]">
                    <span>GROCERY</span>
                    <span>02 / 05</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#134030] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    <a href="/localgrocer/" className="hover:text-[#217a4b] transition-colors">
                      Local Grocer
                    </a>
                  </h3>
                  <p className="font-normal leading-[24px] text-[#4a6358] text-[16px] sm:text-[18px]">
                    A grocery delivery shopping app built around browsing and finding everyday staples.
                  </p>
                </div>
                </article>
              </div>
            </motion.div>

            {/* Project Row Two */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10"
              data-node-id="14:31"
              data-name="Project row two"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                opacity: { duration: 0.55, delay: 0.1, ease: SECTION_EASE },
                y: { duration: 0.6, delay: 0.1, ease: "easeOut" },
              }}
            >
              {/* First Show */}
              <div className="relative rounded-[22px] overflow-hidden shadow-[0_14px_30px_-14px_rgba(32,24,45,0.22)]">
                <article
                  id="first-show"
                  className="relative z-10 h-full bg-[#191816] flex flex-col overflow-hidden rounded-[22px]"
                  data-node-id="14:32"
                >
                <a href="/firstshow/" className="flex flex-col h-full">
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <img
                    alt="First Show"
                    className="size-full object-cover"
                    src={imgProjectArtwork2}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#4ade5a] text-[13px] tracking-[1.65px]">
                    <span>ENTERTAINMENT</span>
                    <span>03 / 05</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-white text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    First Show
                  </h3>
                  <p className="font-normal leading-[24px] text-[#a9b2a9] text-[16px] sm:text-[18px]">
                    A moviegoing app for discovering films, comparing showtimes and booking tickets.
                  </p>
                </div>
                </a>
                </article>
              </div>

              {/* HealthEase */}
              <div className="relative rounded-[22px] overflow-hidden shadow-[0_14px_30px_-14px_rgba(32,24,45,0.22)]">
                <article
                  id="healthease"
                  className="relative z-10 h-full bg-[#f3f7ff] flex flex-col overflow-hidden rounded-[22px]"
                  data-node-id="14:41"
                >
                <a href="/healthease/" className="flex flex-col h-full">
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <img
                    alt="HealthEase"
                    className="size-full object-cover"
                    src={imgProjectArtwork3}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#3f6ac2] text-[13px] tracking-[1.65px]">
                    <span>HEALTHCARE</span>
                    <span>04 / 05</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#1c2745] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    HealthEase
                  </h3>
                  <p className="font-normal leading-[24px] text-[#5b6785] text-[16px] sm:text-[18px]">
                    A healthcare app focused on finding care and managing appointments.
                  </p>
                </div>
                </a>
                </article>
              </div>

              {/* Toki Moki */}
              <div className="relative rounded-[22px] overflow-hidden md:col-span-2 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.22)]">
                <article
                  id="toki-moki"
                  className="relative z-10 h-full bg-[#161224] flex flex-col overflow-hidden rounded-[22px]"
                >
                <a href="/tokimoki/" className="flex flex-col h-full lg:h-[480px] lg:flex-row">
                <div className="relative h-[240px] sm:h-[316px] w-full lg:h-full lg:w-1/2 shrink-0 overflow-hidden bg-[linear-gradient(145deg,#20182d_0%,#5c32a6_100%)] flex items-center justify-center">
                  <div aria-hidden="true" className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[#7c3aed] shadow-[0_0_60px_rgba(192,132,252,0.55)]">
                    <span className="mr-[14px] h-[26px] w-[14px] rounded-full bg-white" />
                    <span className="h-[26px] w-[14px] rounded-full bg-white" />
                    <span className="absolute bottom-[30px] h-[6px] w-[26px] rounded-full bg-white" />
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-[6px] px-[25px] py-[22px] lg:flex-1 lg:px-[40px]">
                  <div className="flex font-bold items-center justify-between text-[#c084fc] text-[13px] tracking-[1.65px]">
                    <span>AI</span>
                    <span>05 / 05</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#f5f3ff] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    Toki Moki
                  </h3>
                  <p className="font-normal leading-[24px] text-[#5d5470] text-[16px] sm:text-[18px]">
                    Project Chat, a project-first AI workspace, plus the guide on this site.
                  </p>
                </div>
                </a>
                </article>
              </div>
            </motion.div>
          </section>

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

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10"
              data-node-id="14:55"
              data-name="Design steps"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                opacity: { duration: 0.55, ease: SECTION_EASE },
                y: { duration: 0.6, ease: "easeOut" },
              }}
            >
              <div className="bg-[#161224] border border-[#2a223d] flex flex-col gap-[10px] rounded-[20px] p-[26px]">
                <p className="font-bold leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
                  01 / STEP
                </p>
                <h3 className="font-bold leading-[37px] text-[#f5f3ff] text-[28px] sm:text-[31px] tracking-[-0.9px]">
                  Understand
                </h3>
                <p className="font-normal leading-[25px] text-[#b8b0cc] text-[16px] sm:text-[18px]">
                  Start with the people, the problem, and what makes the task harder than it needs to be.
                </p>
              </div>

              <div className="bg-[#161224] border border-[#2a223d] flex flex-col gap-[10px] rounded-[20px] p-[26px]">
                <p className="font-bold leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
                  02 / STEP
                </p>
                <h3 className="font-bold leading-[37px] text-[#f5f3ff] text-[28px] sm:text-[31px] tracking-[-0.9px]">
                  Explore
                </h3>
                <p className="font-normal leading-[25px] text-[#b8b0cc] text-[16px] sm:text-[18px]">
                  Sketch and prototype different flows before committing to a visual direction.
                </p>
              </div>

              <div className="bg-[#161224] border border-[#2a223d] flex flex-col gap-[10px] rounded-[20px] p-[26px]">
                <p className="font-bold leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
                  03 / STEP
                </p>
                <h3 className="font-bold leading-[37px] text-[#f5f3ff] text-[28px] sm:text-[31px] tracking-[-0.9px]">
                  Refine
                </h3>
                <p className="font-normal leading-[25px] text-[#b8b0cc] text-[16px] sm:text-[18px]">
                  Use feedback to simplify interaction, clarify hierarchy, and polish the details.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Work experience & education (from CV) */}
          <ExperienceSection />
          <EducationSection />

          {/* Contact Invitation */}
          <ContactSection theme="portfolio" />

          {/* Footer */}
          <footer className="flex flex-col gap-[16px] pb-6" data-node-id="14:5">
            <div className="bg-[#2a223d] h-px w-full" />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <p className="font-bold leading-[24px] text-[#f5f3ff] text-[17px]">
                Indrajeet Kumar
              </p>
              <p className="font-medium leading-[23px] text-[#b8b0cc] text-[16px]">
                UI/UX Design Portfolio
              </p>
            </div>
          </footer>
        </main>
      </div>
      <LoadingScreen />
    </MotionConfig>
  );
}