import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { ShaderFill } from "@figma/expressive-components";
import FlexPage from "./pages/FlexPage";
import {
  setup as setupCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
  render as renderCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
  manifest as manifestCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
} from "./lib/custom-effects/CodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355";

const imgImage1 = "/assets/64e17918d0e4fd6c.png";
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
  const [page, setPage] = useState<"home" | "flex">(() =>
    typeof window !== "undefined" && window.location.pathname === "/flex"
      ? "flex"
      : "home"
  );

  useEffect(() => {
    const onPopState = () => {
      setPage(window.location.pathname === "/flex" ? "flex" : "home");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = (target: "home" | "flex", hash?: string) => {
    const nextPath = target === "flex" ? "/flex" : "/";
    const nextUrl = hash ? `${nextPath}${hash}` : nextPath;
    window.history.pushState({}, "", nextUrl);
    setPage(target);
    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="bg-[#f9f8fc] relative min-h-screen w-full overflow-x-hidden"
        data-node-id="2:2"
        data-name="home"
      >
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
        <header
          className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-sm border-b border-[#e2dbee]"
          data-node-id="2:19"
          data-name="Navigation"
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-[80px] py-[15px]">
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="flex items-center gap-[14px] shrink-0 cursor-pointer text-left"
              data-node-id="7:93"
              data-name="Personal brand"
            >
              <div className="relative h-[35px] w-[29px] shrink-0" data-node-id="7:90">
                <img
                  alt="Indrajeet Kumar"
                  className="size-full object-cover pointer-events-none"
                  src={imgImage1}
                />
              </div>
              <p
                className="font-bold leading-[24px] text-[#20182d] text-[17px] tracking-[-0.35px] whitespace-nowrap"
                data-node-id="16:2"
              >
                Indrajeet Kumar
              </p>
            </button>

            <nav
              className="hidden md:flex items-center gap-[8px]"
              data-node-id="2:16"
              data-name="Project navigation"
            >
              <button
                type="button"
                onClick={() => navigateTo("home")}
                className={`cursor-pointer flex items-center justify-center px-[16px] py-[11px] rounded-[100px] leading-[20px] text-[15px] whitespace-nowrap transition-colors ${
                  page === "home"
                    ? "bg-[#eee7fb] font-bold text-[#5c32a6]"
                    : "font-medium text-[#534b60] hover:text-[#20182d]"
                }`}
                data-node-id="2:5"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigateTo("flex")}
                className={`cursor-pointer flex items-center justify-center px-[16px] py-[11px] rounded-[100px] leading-[20px] text-[15px] whitespace-nowrap transition-colors ${
                  page === "flex"
                    ? "bg-[#eee7fb] font-bold text-[#5c32a6]"
                    : "font-medium text-[#534b60] hover:text-[#20182d]"
                }`}
                data-node-id="7:94"
              >
                Flex
              </button>
              <a
                href="#local-grocer"
                onClick={(e) => {
                  if (page !== "home") {
                    e.preventDefault();
                    navigateTo("home", "#local-grocer");
                  }
                }}
                className="flex items-center justify-center px-[16px] py-[11px] rounded-[100px] font-medium leading-[20px] text-[#534b60] hover:text-[#20182d] text-[15px] whitespace-nowrap transition-colors"
                data-node-id="7:96"
              >
                Local Grocer
              </a>
              <a
                href="#first-show"
                onClick={(e) => {
                  if (page !== "home") {
                    e.preventDefault();
                    navigateTo("home", "#first-show");
                  }
                }}
                className="flex items-center justify-center px-[16px] py-[11px] rounded-[100px] font-medium leading-[20px] text-[#534b60] hover:text-[#20182d] text-[15px] whitespace-nowrap transition-colors"
                data-node-id="7:98"
              >
                First Show
              </a>
              <a
                href="#healthease"
                onClick={(e) => {
                  if (page !== "home") {
                    e.preventDefault();
                    navigateTo("home", "#healthease");
                  }
                }}
                className="flex items-center justify-center px-[16px] py-[11px] rounded-[100px] font-medium leading-[20px] text-[#534b60] hover:text-[#20182d] text-[15px] whitespace-nowrap transition-colors"
                data-node-id="7:100"
              >
                HealthEase
              </a>
            </nav>

            <a
              href="#contact"
              className="relative flex items-center justify-center px-[25px] py-[11px] rounded-[100px] shrink-0 overflow-hidden"
              data-node-id="2:22"
              data-name="Contact"
            >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[100px]">
                <div className="absolute bg-[#5c32a6] inset-0 rounded-[100px]" />
                <ShaderFill
                  className="absolute opacity-20 rounded-[100px]"
                  shader={{
                    setup: setupCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
                    render: renderCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
                    params: {
                      p02: { x: 0, y: 67, color: { r: 0.4000000059604645, g: 0.5, b: 0.699999988079071, a: 1 } },
                      p01: { x: 0, y: 33, color: { r: 0.699999988079071, g: 0.30000001192092896, b: 0.6000000238418579, a: 1 } },
                      p21: { x: 67, y: 33, color: { r: 0.8999999761581421, g: 0.699999988079071, b: 0.44999998807907104, a: 1 } },
                      p30: { x: 100, y: 0, color: { r: 1, g: 0.8199999928474426, b: 0.4000000059604645, a: 1 } },
                      p20: { x: 67, y: 0, color: { r: 1, g: 0.8199999928474426, b: 0.41999998688697815, a: 1 } },
                      p03: { x: 0, y: 100, color: { r: 0.019999999552965164, g: 0.8399999737739563, b: 0.6299999952316284, a: 1 } },
                      tessellation: 128,
                      p33: { x: 100, y: 100, color: { r: 0.07000000029802322, g: 0.5400000214576721, b: 0.699999988079071, a: 1 } },
                      p00: { x: 0, y: 0, color: { r: 1, g: 0.41999998688697815, b: 0.41999998688697815, a: 1 } },
                      p23: { x: 67, y: 100, color: { r: 0.10000000149011612, g: 0.6000000238418579, b: 0.699999988079071, a: 1 } },
                      p12: { x: 33, y: 67, color: { r: 0.3499999940395355, g: 0.6499999761581421, b: 0.6499999761581421, a: 1 } },
                      p22: { x: 67, y: 67, color: { r: 0.20000000298023224, g: 0.6499999761581421, b: 0.550000011920929, a: 1 } },
                      p32: { x: 100, y: 67, color: { r: 0.10000000149011612, g: 0.550000011920929, b: 0.699999988079071, a: 1 } },
                      p13: { x: 33, y: 100, color: { r: 0.10000000149011612, g: 0.699999988079071, b: 0.6499999761581421, a: 1 } },
                      p10: { x: 33, y: 0, color: { r: 1, g: 0.6399999856948853, b: 0.41999998688697815, a: 1 } },
                      p11: { x: 33, y: 33, color: { r: 0.800000011920929, g: 0.550000011920929, b: 0.5, a: 1 } },
                      p31: { x: 100, y: 33, color: { r: 0.5, g: 0.699999988079071, b: 0.3499999940395355, a: 1 } },
                    },
                    manifest: manifestCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
                  }}
                />
              </div>
              <p className="relative z-10 font-bold leading-[20px] text-[15px] text-white whitespace-nowrap">
                Contact
              </p>
            </a>
          </div>
        </header>

        {page === "flex" ? (
          <FlexPage onNavigateHome={() => navigateTo("home")} />
        ) : (
          <main id="top" className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0 py-10 sm:py-14 lg:py-[64px] flex flex-col gap-16 lg:gap-[88px]">
          {/* Introduction Hero */}
          <section
            className="bg-[#eee7fb] rounded-[24px] sm:rounded-[30px] p-6 sm:p-10 lg:p-[48px]"
            data-node-id="11:200"
            data-name="Introduction"
          >
            <div
              className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12"
              data-node-id="11:199"
            >
              <div
                className="flex flex-col gap-[17px] items-start w-full lg:w-[573px]"
                data-node-id="11:142"
              >
                <motion.p
                  className="font-bold leading-[22px] text-[#5c32a6] text-[14px] sm:text-[15px] tracking-[2.1px]"
                  data-node-id="11:139"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: TEXT_EASE }}
                >
                  UI/UX DESIGNER
                </motion.p>

                <motion.div
                  className="font-bold text-[#20182d] text-5xl sm:text-7xl lg:text-[86px] tracking-[-2px] lg:tracking-[-5px] leading-[1.02] lg:leading-[85px]"
                  data-node-id="8:104"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: TEXT_EASE }}
                >
                  <p className="mb-0">I’m Indrajeet</p>
                  <p>Kumar</p>
                </motion.div>

                <motion.p
                  className="font-medium leading-[1.38] lg:leading-[33px] text-[#20182d] text-xl sm:text-[24px] tracking-[-0.42px]"
                  data-node-id="11:439"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.35, ease: TEXT_EASE }}
                >
                  “A creative problem-solver bridging the gap between imagination and functional design.”
                </motion.p>

                <motion.p
                  className="font-normal leading-[1.55] lg:leading-[29px] text-[#534b60] text-base sm:text-[19px]"
                  data-node-id="11:195"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.45, ease: TEXT_EASE }}
                >
                  A designer and visual thinker dedicated to crafting impactful digital experiences and brand identities. Blending creativity with strategy, I help turn unique ideas into thoughtful, user-centered designs. Let’s build something remarkable together.
                </motion.p>
              </div>

              <motion.div
                className="relative h-[300px] sm:h-[380px] lg:h-[432px] w-full lg:w-[500px] rounded-[22px] overflow-hidden shrink-0"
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
                <img
                  alt="Mountain portrait"
                  className="size-full object-cover rounded-[22px]"
                  src={imgMountainPortrait}
                />
              </motion.div>
            </div>
          </section>

          {/* Selected Work */}
          <section className="flex flex-col gap-[26px]" data-node-id="14:2" data-name="Selected work">
            <div className="bg-[#e2dbee] h-px w-full" data-node-id="14:6" />

            <motion.div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              data-node-id="14:7"
              data-name="Section heading"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: SECTION_EASE }}
            >
              <div className="flex flex-col font-bold gap-[8px]" data-node-id="14:8">
                <p className="leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
                  01 / PORTFOLIO
                </p>
                <h2 className="leading-[1.1] lg:leading-[70px] text-[#20182d] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
                  Selected work
                </h2>
              </div>
              <p className="font-medium leading-[25px] text-[#534b60] text-[18px]">
                Four interface concepts
              </p>
            </motion.div>

            {/* Project Row One */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-[24px]"
              data-node-id="14:12"
              data-name="Project row one"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ opacity: 0, y: 120 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                opacity: { duration: 0.55, ease: SECTION_EASE },
                y: { duration: 0.6, ease: "easeOut" },
              }}
            >
              {/* Flex */}
              <article
                id="flex"
                onClick={() => navigateTo("flex")}
                className="cursor-pointer bg-white border border-[#e2dbee] flex flex-col overflow-hidden rounded-[22px] hover:border-[#5c32a6]/40 hover:shadow-md transition-all"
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
                  <img
                    alt="Flex SaaS Dashboard"
                    className="absolute inset-0 size-full object-cover"
                    src={imgProjectArtwork}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#5c32a6] text-[13px] tracking-[1.65px]">
                    <span className="uppercase">SaaS Dashboard</span>
                    <span>01 / 04</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#20182d] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    Flex
                  </h3>
                  <p className="font-normal leading-[24px] text-[#534b60] text-[16px] sm:text-[18px]">
                    A B2B SaaS operational command center and analytics dashboard unifying CRM, invoicing, project tracking, and resource planning into one modular workspace.
                  </p>
                </div>
              </article>

              {/* Local Grocer */}
              <article
                id="local-grocer"
                className="bg-white border border-[#e2dbee] flex flex-col overflow-hidden rounded-[22px]"
                data-node-id="14:22"
              >
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <img
                    alt="Local Grocer"
                    className="size-full object-cover"
                    src={imgProjectArtwork1}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#5c32a6] text-[13px] tracking-[1.65px]">
                    <span>GROCERY</span>
                    <span>02 / 04</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#20182d] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    Local Grocer
                  </h3>
                  <p className="font-normal leading-[24px] text-[#534b60] text-[16px] sm:text-[18px]">
                    A grocery delivery shopping concept built around browsing and finding everyday staples.
                  </p>
                </div>
              </article>
            </motion.div>

            {/* Project Row Two */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-[24px]"
              data-node-id="14:31"
              data-name="Project row two"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ opacity: 0, y: 120 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.1, ease: SECTION_EASE },
                y: { duration: 0.6, delay: 0.1, ease: "easeOut" },
              }}
            >
              {/* First Show */}
              <article
                id="first-show"
                className="bg-white border border-[#e2dbee] flex flex-col overflow-hidden rounded-[22px]"
                data-node-id="14:32"
              >
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <img
                    alt="First Show"
                    className="size-full object-cover"
                    src={imgProjectArtwork2}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#5c32a6] text-[13px] tracking-[1.65px]">
                    <span>ENTERTAINMENT</span>
                    <span>03 / 04</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#20182d] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    First Show
                  </h3>
                  <p className="font-normal leading-[24px] text-[#534b60] text-[16px] sm:text-[18px]">
                    A moviegoing concept for discovering films and comparing showtimes and booking show ticket.
                  </p>
                </div>
              </article>

              {/* HealthEase */}
              <article
                id="healthease"
                className="bg-white border border-[#e2dbee] flex flex-col overflow-hidden rounded-[22px]"
                data-node-id="14:41"
              >
                <div className="relative h-[240px] sm:h-[316px] w-full overflow-hidden">
                  <img
                    alt="HealthEase"
                    className="size-full object-cover"
                    src={imgProjectArtwork3}
                  />
                </div>
                <div className="flex flex-col gap-[6px] px-[25px] py-[22px]">
                  <div className="flex font-bold items-center justify-between text-[#5c32a6] text-[13px] tracking-[1.65px]">
                    <span>HEALTHCARE</span>
                    <span>04 / 04</span>
                  </div>
                  <h3 className="font-bold leading-[40px] text-[#20182d] text-[28px] sm:text-[34px] tracking-[-1.25px]">
                    HealthEase
                  </h3>
                  <p className="font-normal leading-[24px] text-[#534b60] text-[16px] sm:text-[18px]">
                    A healthcare interface concept focused on finding care and managing appointments.
                  </p>
                </div>
              </article>
            </motion.div>
          </section>

          {/* Design Approach */}
          <section className="flex flex-col gap-[26px]" data-node-id="14:3" data-name="Design approach">
            <div className="bg-[#e2dbee] h-px w-full" data-node-id="14:50" />

            <motion.div
              className="flex flex-col gap-[10px]"
              data-node-id="14:51"
              data-name="Section heading"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: SECTION_EASE }}
            >
              <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
                02 / PROCESS
              </p>
              <h2 className="font-bold leading-[1.15] lg:leading-[77px] text-[#20182d] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
                How I design
              </h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-[24px]"
              data-node-id="14:55"
              data-name="Design steps"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                opacity: { duration: 0.55, ease: SECTION_EASE },
                y: { duration: 0.6, ease: "easeOut" },
              }}
            >
              <div className="bg-[#f0ebf8] border border-[#e2dbee] flex flex-col gap-[10px] rounded-[20px] p-[26px]">
                <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
                  01 / STEP
                </p>
                <h3 className="font-bold leading-[37px] text-[#20182d] text-[28px] sm:text-[31px] tracking-[-0.9px]">
                  Understand
                </h3>
                <p className="font-normal leading-[25px] text-[#534b60] text-[16px] sm:text-[18px]">
                  Start with the people, the problem, and what makes the task harder than it needs to be.
                </p>
              </div>

              <div className="bg-[#f0ebf8] border border-[#e2dbee] flex flex-col gap-[10px] rounded-[20px] p-[26px]">
                <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
                  02 / STEP
                </p>
                <h3 className="font-bold leading-[37px] text-[#20182d] text-[28px] sm:text-[31px] tracking-[-0.9px]">
                  Explore
                </h3>
                <p className="font-normal leading-[25px] text-[#534b60] text-[16px] sm:text-[18px]">
                  Sketch and prototype different flows before committing to a visual direction.
                </p>
              </div>

              <div className="bg-[#f0ebf8] border border-[#e2dbee] flex flex-col gap-[10px] rounded-[20px] p-[26px]">
                <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
                  03 / STEP
                </p>
                <h3 className="font-bold leading-[37px] text-[#20182d] text-[28px] sm:text-[31px] tracking-[-0.9px]">
                  Refine
                </h3>
                <p className="font-normal leading-[25px] text-[#534b60] text-[16px] sm:text-[18px]">
                  Use feedback to simplify interaction, clarify hierarchy, and polish the details.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Contact Invitation */}
          <section
            id="contact"
            className="flex flex-col justify-between gap-8 rounded-[24px] sm:rounded-[28px] p-8 sm:p-12 lg:px-[48px] lg:pt-[42px] lg:pb-[38px]"
            data-node-id="14:4"
            style={{
              backgroundImage:
                "linear-gradient(145.48deg, rgb(36, 23, 56) 0%, rgb(76, 39, 133) 100%)",
            }}
          >
            <div className="flex flex-col gap-[10px]">
              <p className="font-bold leading-[18px] text-[#e4d4ff] text-[13px] tracking-[1.65px]">
                03 / CONTACT
              </p>
              <h2 className="font-bold leading-[1.1] lg:leading-[75px] text-4xl sm:text-5xl lg:text-[68px] text-white tracking-[-2px] lg:tracking-[-3.6px]">
                Let’s work together.
              </h2>
              <p className="font-normal leading-[1.4] lg:leading-[32px] text-[#f0e5ff] text-lg sm:text-[23px]">
                Have a project in mind? I’d love to hear what you’re building.
              </p>
            </div>
            <div className="bg-[#bea7e861] h-px w-full" />
          </section>

          {/* Footer */}
          <footer className="flex flex-col gap-[16px] pb-6" data-node-id="14:5">
            <div className="bg-[#e2dbee] h-px w-full" />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <p className="font-bold leading-[24px] text-[#20182d] text-[17px]">
                Indrajeet Kumar
              </p>
              <p className="font-medium leading-[23px] text-[#534b60] text-[16px]">
                UI/UX Design Portfolio
              </p>
            </div>
          </footer>
        </main>
        )}
      </div>
    </MotionConfig>
  );
}