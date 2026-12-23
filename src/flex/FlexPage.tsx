import { useEffect } from "react";
import { motion, MotionConfig } from "motion/react";
import InteractiveBackground from "../components/InteractiveBackground";
import BackToTop from "./BackToTop";
import BrandIdentitySheet from "./BrandIdentitySheet";
import DesignSystemSheet from "./DesignSystemSheet";
import FlexCursor from "./FlexCursor";
import InformationArchitectureSheet from "./InformationArchitectureSheet";
import ProblemsSolutionSheet from "./ProblemsSolutionSheet";
import ProjectWrapUpSheet from "./ProjectWrapUpSheet";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";
import UserFlowSheet from "./UserFlowSheet";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: EASE },
};

export default function FlexPage() {
  // Match the overscroll / page background to the Flex palette.
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#f7f7f7";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-cursor min-h-screen w-full overflow-x-hidden bg-[#f7f7f7]">
        <InteractiveBackground palette="flex" />
        <FlexCursor />
        <BackToTop variant="flex" />
        <SiteNav active="flex" base="/" theme="flex" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12 lg:px-[80px] lg:pt-20">
          <motion.section {...fadeUp} className="max-w-[900px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#145aaf] sm:text-[13px]">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#338cff]" />
              SaaS Dashboard · 01 / 06
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-[#282828] sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
              Flex
            </h1>
            <a
              href="https://new-ten-ebon-92.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-[100px] bg-[#282828] px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-[#145aaf]"
            >
              <span>Live Prototype</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-4 text-[16px] leading-[26px] text-[#6a6a6a] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
              A B2B SaaS operational command center and analytics dashboard
              unifying CRM, invoicing, project tracking, and resource planning
              into one modular workspace.
            </p>
          </motion.section>

          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[18px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] sm:mt-12 sm:rounded-[22px] lg:mt-16"
          >
            <img
              src="/assets/flex-cover.gif"
              alt="Flex dashboard preview"
              className="block aspect-video w-full object-cover"
              loading="eager"
            />
          </motion.section>

          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <BrandIdentitySheet />
          </motion.section>

          {/* Problems & design responses — crisp SVG/Tailwind on mobile, original GIF on desktop */}
          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <div className="md:hidden">
              <ProblemsSolutionSheet />
            </div>
            <img
              src="/assets/flex-problems-solution.gif"
              alt="Flex problems and design responses: slow setup, hard to start from scratch, no visibility into runs, surprise AI bills, missed or overlapping jobs, scattered tools"
              width={1920}
              height={2444}
              className="hidden h-auto w-full md:block"
              loading="lazy"
              decoding="async"
            />
          </motion.section>

          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <UserFlowSheet />
          </motion.section>

          {/* Information architecture — crisp SVG/Tailwind on mobile, full image on desktop */}
          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <div className="md:hidden">
              <InformationArchitectureSheet />
            </div>
            <img
              src="/assets/flex-information-architecture.png"
              width={1920}
              height={1921}
              alt="Flex information architecture: global bar, Dashboard, Automation, Others navigation tree, IA decisions, and primary persona Alex"
              className="hidden h-auto w-full md:block"
              loading="lazy"
              decoding="async"
            />
          </motion.section>

          {/* Design system — crisp SVG/Tailwind on mobile, full high-res export on desktop */}
          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <div className="md:hidden">
              <DesignSystemSheet />
            </div>
            <img
              src="/assets/flex-design-system.png"
              width={1920}
              height={8006}
              alt="Flex Design System: color palette, typography scale, spacing and radius, elevation, core UI components, and iconography"
              className="hidden h-auto w-full md:block"
              loading="lazy"
              decoding="async"
            />
          </motion.section>

          {/* Screen 1 — exported directly from Figma at 2x resolution */}
          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <img
              src="/assets/flex-screen-1.png"
              width={1920}
              height={8518}
              alt="Flex Screen 1: onboarding and product screens showcase"
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </motion.section>

          {/* Screen 2 — exported directly from Figma at 2x resolution */}
          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <img
              src="/assets/flex-screen-2.png"
              width={1920}
              height={13214}
              alt="Flex Screen 2: dashboard, workflows, executions, schedules, and analytics screens showcase"
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </motion.section>

          {/* Project wrap-up — crisp SVG/Tailwind on mobile, 2x Figma export on desktop */}
          <motion.section
            {...fadeUp}
            className="mt-8 overflow-hidden rounded-[22px] border border-[#e5e5e5] bg-white shadow-[0_24px_60px_-24px_rgba(40,40,40,0.18)] lg:mt-12"
          >
            <div className="md:hidden">
              <ProjectWrapUpSheet />
            </div>
            <img
              src="/assets/flex-wrap-up.png"
              width={1920}
              height={1080}
              alt="Flex Project wrap-up: Build workflows. See what they cost."
              className="hidden h-auto w-full md:block"
              loading="lazy"
              decoding="async"
            />
          </motion.section>

          <motion.section
            {...fadeUp}
            className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:gap-8 md:grid-cols-3"
          >
            {[
              ["Role", "Website development, Product & UI/UX design"],
              ["Type", "B2B SaaS dashboard"],
              ["Scope", "CRM, invoicing, projects, resource planning"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-[18px] border border-[#e5e5e5] bg-white px-5 py-5 sm:rounded-[22px] sm:px-[25px] sm:py-[22px]"
              >
                <p className="text-[13px] font-bold uppercase tracking-[1.65px] text-[#145aaf]">
                  {label}
                </p>
                <p className="mt-2 text-[18px] font-bold leading-[26px] tracking-[-0.5px] text-[#282828] sm:text-[20px] sm:leading-[28px]">
                  {value}
                </p>
              </div>
            ))}
          </motion.section>

          <motion.section {...fadeUp} className="mt-12 max-w-[900px] sm:mt-20">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-1.5px] text-[#282828] sm:text-5xl sm:tracking-[-2px]">
              The idea
            </h2>
            <p className="mt-4 text-[16px] leading-[26px] text-[#6a6a6a] sm:mt-5 sm:text-[18px] sm:leading-[28px]">
              Teams usually juggle separate tools for customers, invoices,
              projects, and staffing. Flex pulls them into a single modular
              workspace so the whole operation can be read and run from one
              place.
            </p>
          </motion.section>

          <motion.div {...fadeUp} className="mt-10 sm:mt-16">
            <a
              href="/"
              className="inline-flex items-center rounded-[100px] bg-[#282828] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#145aaf]"
            >
              ← See more projects
            </a>
          </motion.div>
          <div className="mt-12">
            <ContactSection theme="flex" />
          </div>
        </main>
        <SiteFooter theme="flex" />
      </div>
    </MotionConfig>
  );
}
