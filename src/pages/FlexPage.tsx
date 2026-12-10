import { motion } from "motion/react";

const imgMaterialSymbolsStars2Rounded = "/assets/flex/05e822b6d39b0cf1.svg";
const imgVecteezyGmailLogoIcon726780151 = "/assets/flex/85d5e94921b8d096.png";
const imgDiscordIcon1 = "/assets/flex/a8f8593ffe72c2f9.png";
const imgSlack1 = "/assets/flex/f3a30f17e52696e4.png";
const imgClipart12280541 = "/assets/flex/a5f1a79b6170b03b.png";
const imgPngfindComGooglePhotosIconPng55826571 = "/assets/flex/6ea2b862c1ad8c97.png";
const img549036GoogleDriveVf6C32645Dd8F1 = "/assets/flex/8281dee673d0a456.png";
const imgLogo = "/assets/flex/ec860c6a27e5b83c.png";
const imgFlexWord = "/assets/flex/b0b5a366c6eefffe.png";
const imgFreeMacBookProProledXdrDisplayMockup1 = "/assets/flex/751319a83fd57743.png";
const imgLine4 = "/assets/flex/2a2877de7fc41a08.svg";
const imgLine7 = "/assets/flex/c3a41de09c78132e.svg";
const imgLine8 = "/assets/flex/8add975578187409.svg";
const imgLine5 = "/assets/flex/2a9653a0b576cc98.svg";
const imgEllipse10 = "/assets/flex/ae531031f462714c.svg";
const imgVector1 = "/assets/flex/1d344dc6d5807823.svg";
const imgVector2 = "/assets/flex/34479631e6f671ec.svg";
const imgVector3 = "/assets/flex/ca71e774a8a87d31.svg";
const imgVector4 = "/assets/flex/a0fd18d8b21e4446.svg";
const imgVector5 = "/assets/flex/2e5f0cca5680cf96.svg";
const imgVector6 = "/assets/flex/0f162ab79f9ea1c0.svg";
const imgVector7 = "/assets/flex/d06f4502b085db83.svg";
const imgVector8 = "/assets/flex/f765bc2e1d7e69d8.svg";

const SECTION_EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];
const MOCKUP_EASE: [number, number, number, number] = [1, 0, 0.39, 1.007];

interface FlexPageProps {
  onNavigateHome: () => void;
}

export default function FlexPage({ onNavigateHome }: FlexPageProps) {
  return (
    <main className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0 py-8 sm:py-12 flex flex-col gap-12 lg:gap-16">
      {/* Top breadcrumb / back */}
      <motion.div
        className="flex flex-wrap items-center justify-between gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: SECTION_EASE }}
      >
        <div className="flex flex-col gap-1">
          <p className="font-bold text-[#5c32a6] text-[13px] tracking-[1.65px] uppercase">
            01 / 04 · SaaS Dashboard
          </p>
          <h1 className="font-bold text-[#20182d] text-3xl sm:text-5xl tracking-[-1.8px]">
            Flex — AI Automation &amp; SaaS Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={onNavigateHome}
          className="cursor-pointer rounded-[100px] border border-[#e2dbee] bg-white px-5 py-2.5 text-[15px] font-medium text-[#20182d] hover:bg-[#eee7fb] hover:text-[#5c32a6] transition-colors"
        >
          ← Back to Home
        </button>
      </motion.div>

      {/* Figma Cover Frame (161:1070) — 1920x1080 responsive canvas */}
      <section
        aria-label="Flex SaaS Dashboard Cover"
        className="relative w-full aspect-[1920/1080] overflow-hidden rounded-[20px] sm:rounded-[30px] border border-[#e2dbee] bg-[#f7f7f7] shadow-[0px_20px_50px_0px_rgba(32,24,45,0.08)]"
        data-node-id="161:1070"
        data-name="cover"
      >
        {/* Background workflow diagram (161:1423) */}
        <div
          className="hidden sm:block absolute left-[87%] top-[4%] w-[25.7%] h-[59%] opacity-40 pointer-events-none"
          data-node-id="161:1423"
        >
          <div className="absolute left-[43.9%] top-0 w-[12.1%] aspect-square bg-white border border-[#eaeaea] rounded-[10px] shadow-[0px_2px_4px_0px_#0000000a] flex items-center justify-center opacity-60 p-2">
            <img alt="" className="w-3/5 h-3/5 object-contain" src={imgVecteezyGmailLogoIcon726780151} />
          </div>
          <div className="absolute left-[82%] top-[26.5%] w-[12.1%] aspect-square bg-white border border-[#eaeaea] rounded-[10px] shadow-[0px_2px_4px_0px_#0000000a] flex items-center justify-center opacity-60 p-2">
            <img alt="" className="w-3/5 h-3/5 object-contain" src={imgDiscordIcon1} />
          </div>
          <div className="absolute left-[11.9%] top-[57.8%] w-[12.1%] aspect-square bg-white border border-[#eaeaea] rounded-[10px] shadow-[0px_2px_4px_0px_#0000000a] flex items-center justify-center opacity-40 p-2">
            <img alt="" className="w-3/5 h-3/5 object-contain" src={imgSlack1} />
          </div>
          <div className="absolute left-[43.9%] top-[57.8%] w-[12.1%] aspect-square bg-white border border-[#eaeaea] rounded-[10px] shadow-[0px_2px_4px_0px_#0000000a] flex items-center justify-center opacity-40 p-2">
            <img alt="" className="w-3/5 h-3/5 object-contain" src={imgClipart12280541} />
          </div>
          <div className="absolute left-[77.3%] top-[57.8%] w-[12.1%] aspect-square bg-white border border-[#eaeaea] rounded-[10px] shadow-[0px_2px_4px_0px_#0000000a] flex items-center justify-center opacity-40 p-2">
            <img alt="" className="w-3/5 h-3/5 object-contain" src={imgPngfindComGooglePhotosIconPng55826571} />
          </div>
          <div className="absolute left-[5.5%] top-[26.3%] w-[12.1%] aspect-square bg-white border border-[#eaeaea] rounded-[10px] shadow-[0px_2px_4px_0px_#0000000a] flex items-center justify-center opacity-60 p-2">
            <img alt="" className="w-3/5 h-3/5 object-contain" src={img549036GoogleDriveVf6C32645Dd8F1} />
          </div>
          <div className="absolute left-[36%] top-[21.5%] w-[27.7%] h-[19.3%] bg-white border-[1.5px] border-[#328efb] rounded-[12px] drop-shadow-[0px_2px_10px_#89bfff70] flex flex-col items-center justify-center gap-1 p-2 opacity-60">
            <div className="bg-[#efefef] rounded-[8px] w-7 h-7 flex items-center justify-center">
              <img alt="" className="w-4 h-4" src={imgMaterialSymbolsStars2Rounded} />
            </div>
            <p className="text-[10px] font-medium text-black leading-none">AI Agent</p>
          </div>
          <img alt="" className="hidden" src={imgLine4} />
          <img alt="" className="hidden" src={imgLine7} />
          <img alt="" className="hidden" src={imgLine8} />
          <img alt="" className="hidden" src={imgLine5} />
        </div>

        {/* Central glass card (161:1093) */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90.36%] h-[91.3%] bg-[#f0f0f099] border-2 sm:border-4 border-[#eaeaea] rounded-[20px] sm:rounded-[40px] shadow-[0px_26px_50px_0px_#00000040] overflow-hidden"
          data-node-id="161:1093"
        >
          {/* Ambient glow ellipses */}
          <div className="absolute left-0 top-[-20.6%] w-full h-[41.2%] pointer-events-none" data-node-id="161:1129">
            <img alt="" className="size-full object-cover" src={imgEllipse10} />
          </div>
          <div className="absolute left-0 top-[79.4%] w-full h-[41.2%] pointer-events-none" data-node-id="161:1130">
            <img alt="" className="size-full object-cover" src={imgEllipse10} />
          </div>

          {/* Floating sparkline chart accents */}
          <div className="absolute left-[2.4%] top-[67.1%] w-[9.7%] h-[11.2%] -rotate-[27.33deg] pointer-events-none" data-node-id="161:1197">
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector1} />
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector2} />
          </div>
          <div className="absolute left-[72%] top-[70%] w-[5.9%] h-[3.8%] -translate-x-1/2 pointer-events-none" data-node-id="161:1194">
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector3} />
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector4} />
          </div>
          <div className="absolute left-[64.3%] top-[25.3%] w-[5.9%] h-[3.8%] -translate-x-1/2 pointer-events-none" data-node-id="161:1186">
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector5} />
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector6} />
          </div>
          <div className="absolute left-[42.6%] bottom-0 w-[5.9%] h-[3.8%] -translate-x-1/2 pointer-events-none" data-node-id="161:1190">
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector7} />
            <img alt="" className="absolute inset-0 size-full object-contain" src={imgVector8} />
          </div>
        </div>

        {/* Flex Logo + Blurred Glow Copy (161:1137) */}
        <div className="contents" data-node-id="161:1137">
          {/* Blurred shadow layer (161:1142) */}
          <div
            className="absolute left-[61%] top-[7.7%] w-[29.58%] h-[18.33%] blur-[8px] sm:blur-[11.2px] pointer-events-none"
            data-node-id="161:1142"
            data-name="Flex Logo"
          >
            <div className="absolute inset-y-0 left-0 right-[64.13%] bg-black rounded-[16px] sm:rounded-[40px]" />
            <div className="absolute left-[5.25%] right-[69.37%] top-1/2 -translate-y-1/2 aspect-square rounded-[10px] sm:rounded-[20px] overflow-hidden">
              <img
                alt=""
                className="absolute h-[197.86%] left-[-48.61%] max-w-none top-[-36.56%] w-[197.79%]"
                src={imgLogo}
              />
            </div>
            <div className="absolute left-[35.59%] right-0 top-1/2 -translate-y-1/2 aspect-[114/53] rounded-[10px] sm:rounded-[20px] overflow-hidden">
              <img alt="" className="size-full object-contain object-bottom" src={imgFlexWord} />
            </div>
          </div>

          {/* Crisp foreground Flex Logo (161:1138) */}
          <div
            className="absolute left-[61%] top-[7.7%] w-[29.58%] h-[18.33%]"
            data-node-id="161:1138"
            data-name="Flex Logo"
          >
            <div
              className="absolute inset-y-0 left-0 right-[64.13%] bg-black rounded-[16px] sm:rounded-[40px]"
              data-node-id="161:1139"
            />
            {/* Animated rotating logo mark (161:1140) */}
            <motion.div
              className="absolute left-[5.25%] right-[69.37%] top-1/2 aspect-square rounded-[10px] sm:rounded-[20px] overflow-hidden"
              data-node-id="161:1140"
              data-name="logo"
              style={{ transformOrigin: "50% 50%" }}
              initial={{ y: "-50%", rotate: 0 }}
              animate={{ y: "-50%", rotate: [0, -90, 0, 0, -90, 0] }}
              transition={{
                rotate: {
                  duration: 5.603,
                  times: [0, 0.2714, 0.4993, 0.5007, 0.7721, 1],
                  ease: SECTION_EASE,
                  repeat: Infinity,
                },
              }}
            >
              <img
                alt="Flex logo mark"
                className="absolute h-[197.86%] left-[-48.61%] max-w-none top-[-36.56%] w-[197.79%] pointer-events-none"
                src={imgLogo}
              />
            </motion.div>
            <div
              className="absolute left-[35.59%] right-0 top-1/2 -translate-y-1/2 aspect-[114/53] rounded-[10px] sm:rounded-[20px] overflow-hidden"
              data-node-id="161:1141"
            >
              <img alt="FLEX" className="size-full object-contain object-bottom pointer-events-none" src={imgFlexWord} />
            </div>
          </div>
        </div>

        {/* MacBook Pro Mockup (161:1092) — slides up on load with Figma bezier */}
        <motion.div
          className="absolute left-[-11.3%] top-[-17.68%] w-[99.11%] h-[132.13%] pointer-events-none"
          data-node-id="161:1092"
          data-name="Free MacBook Pro PROLED XDR Display Mockup 1"
          style={{ transformOrigin: "50% 50%" }}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            y: { duration: 1.0, ease: MOCKUP_EASE },
            opacity: { duration: 0.5, ease: SECTION_EASE },
          }}
        >
          <img
            alt="Flex SaaS Dashboard on MacBook Pro"
            className="size-full object-cover"
            src={imgFreeMacBookProProledXdrDisplayMockup1}
          />
        </motion.div>
      </section>

      {/* Scroll-triggered Project Summary */}
      <motion.section
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: SECTION_EASE }}
      >
        <div className="bg-white border border-[#e2dbee] rounded-[20px] p-6 flex flex-col gap-2">
          <p className="font-bold text-[#5c32a6] text-[13px] tracking-[1.65px]">OVERVIEW</p>
          <h2 className="font-bold text-[#20182d] text-[24px] tracking-[-0.6px]">
            Unified AI Workspace
          </h2>
          <p className="text-[#534b60] text-[16px] leading-[24px]">
            A B2B SaaS operational command center unifying AI workflows, token usage analytics, execution logs, and cost tracking.
          </p>
        </div>

        <div className="bg-white border border-[#e2dbee] rounded-[20px] p-6 flex flex-col gap-2">
          <p className="font-bold text-[#5c32a6] text-[13px] tracking-[1.65px]">KEY METRICS</p>
          <h2 className="font-bold text-[#20182d] text-[24px] tracking-[-0.6px]">
            Real-time Telemetry
          </h2>
          <p className="text-[#534b60] text-[16px] leading-[24px]">
            Tracks 12.4K+ runs, 98.7% success rate, and per-model token spend across GPT-4o, Claude 3.5 Sonnet, and custom agents.
          </p>
        </div>

        <div className="bg-white border border-[#e2dbee] rounded-[20px] p-6 flex flex-col gap-2">
          <p className="font-bold text-[#5c32a6] text-[13px] tracking-[1.65px]">MOTION</p>
          <h2 className="font-bold text-[#20182d] text-[24px] tracking-[-0.6px]">
            Figma-Faithful Timing
          </h2>
          <p className="text-[#534b60] text-[16px] leading-[24px]">
            Preserves the 5.603s logo rotation loop and MacBook Pro entrance curve directly from the Flex Figma cover file.
          </p>
        </div>
      </motion.section>
    </main>
  );
}
