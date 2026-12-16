import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: EASE },
};

const LIVE_URL = "https://toki-moki.vercel.app/";

const FACTS = [
  { label: "Role", value: "Concept, UX writing, UI design and front-end build" },
  { label: "Where it lives", value: "A floating button on every page of this portfolio, and its own Project Chat site" },
  { label: "Built with", value: "React, TypeScript, Motion, a Vercel serverless function and the Gemini API" },
  { label: "Answers from", value: "A written set of notes about my projects, process and CV" },
];

const STEPS = [
  { title: "Ask", text: "Visitors type a question or tap one of the suggestion chips. The chips are shuffled on every visit." },
  { title: "Route", text: "Before anything is sent, the page checks the message. Asking for a project page opens it, and asking to email me opens a guided email chat." },
  { title: "Answer", text: "Everything else goes to a serverless function that asks Gemini to answer using only my portfolio notes, in plain text." },
  { title: "Stay on topic", text: "Questions that have nothing to do with me, my work or design get a short, polite redirect instead of a made-up answer." },
];

const DECISIONS = [
  { title: "One companion, many moods", text: "The orb re-colours itself on each project page (Flex grey, Local Grocer green, First Show neon, HealthEase blue), so it always feels like part of the page it sits on." },
  { title: "A face, not a chat icon", text: "Two eyes that blink and a mouth that moves while it thinks. It makes waiting feel like a conversation, not a loading state." },
  { title: "Plain text, short answers", text: "Replies stream in a few characters at a time and never use markdown, so nothing looks broken inside the small panel." },
  { title: "Helps people act", text: "It does more than answer. It jumps to a case study or starts an email to me, which is what a recruiter usually wants next." },
];

const ORBS = [
  { name: "Portfolio", color: "#5c32a6" },
  { name: "Flex", color: "#282828" },
  { name: "Local Grocer", color: "#217a4b" },
  { name: "First Show", color: "#22c55e" },
  { name: "HealthEase", color: "#3f6ac2" },
];

const CHAT = [
  { from: "user", text: "What is Flex designed to solve?" },
  { from: "toki", text: "Flex is a B2B dashboard for no-code AI workflows. It gives teams one place to watch health, spend and failed runs, so surprise AI bills and silent failures stop being surprises." },
  { from: "user", text: "Open the Local Grocer project page" },
  { from: "toki", text: "Opening the Local Grocer project page..." },
] as const;

function Orb({ color, size = 96 }: { color: string; size?: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex shrink-0 items-center justify-center rounded-full"
      style={{ width: size, height: size, background: color }}
    >
      <div className="flex items-center gap-[18%]" style={{ marginTop: -size * 0.04 }}>
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="block rounded-full bg-white"
            style={{ width: size * 0.12, height: size * 0.2 }}
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          />
        ))}
      </div>
      <motion.span
        className="absolute rounded-full bg-white"
        style={{ width: size * 0.2, height: size * 0.05, bottom: size * 0.24 }}
        animate={{ scaleX: [1, 1.5, 0.8, 1.3, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
    </div>
  );
}

export default function TokiMokiPage() {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#f7f4fc";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  // Replay the example conversation one message at a time while it is on screen.
  useEffect(() => {
    if (shown >= CHAT.length) return;
    const id = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 600 : 1400);
    return () => window.clearTimeout(id);
  }, [shown]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-hidden bg-[#f7f4fc]">
        <BackToTop variant="purple" />
        <SiteNav active="toki-moki" base="/" theme="portfolio" />

        <main className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-16 px-4 pb-10 pt-8 sm:gap-24 sm:px-8 sm:pb-14 sm:pt-12 lg:gap-[120px] lg:px-[80px] lg:pt-20">
          {/* Hero */}
          <motion.section {...fadeUp} className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-[860px]">
              <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">
                <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#5c32a6]" />
                AI Assistant · 05 / 05
              </p>
              <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-[#20182d] sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
                Toki Moki
              </h1>
              <p className="mt-4 text-[16px] leading-[26px] text-[#5d5470] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
                A small AI companion that answers questions about my work, opens project pages and
                starts an email to me, right from the portfolio.
              </p>
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-[100px] bg-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#3f2275] sm:mt-8"
              >
                Toki Moki — Project Chat ↗
              </a>
            </div>
            <Orb color="#5c32a6" size={160} />
          </motion.section>

          {/* Facts */}
          <motion.section {...fadeUp} className="grid gap-px overflow-hidden rounded-[22px] bg-[#e2dbee] sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col gap-2 bg-white px-6 py-6">
                <span className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6]">{f.label}</span>
                <span className="text-[16px] leading-[24px] text-[#20182d]">{f.value}</span>
              </div>
            ))}
          </motion.section>

          {/* Problem and idea */}
          <motion.section {...fadeUp} className="grid gap-10 lg:grid-cols-2 lg:gap-[80px]">
            <div className="flex flex-col gap-4">
              <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">The problem</h2>
              <p className="text-[17px] leading-[28px] text-[#5d5470]">
                A recruiter spends a minute or two on a portfolio. Case studies are long, the CV is
                on another page, and the one thing they want to know is rarely where they first look.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">The idea</h2>
              <p className="text-[17px] leading-[28px] text-[#5d5470]">
                Put a friendly guide on every page. Ask a question in plain words and get a short
                answer, or jump straight to the right case study. It knows my projects, process,
                background and how this site was built, and it admits when something is outside that.
              </p>
            </div>
          </motion.section>

          {/* Orbs */}
          <motion.section {...fadeUp} className="flex flex-col gap-8">
            <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">One character, five colours</h2>
            <div className="flex flex-wrap items-end gap-6 sm:gap-10">
              {ORBS.map((o) => (
                <div key={o.name} className="flex flex-col items-center gap-3">
                  <Orb color={o.color} size={88} />
                  <span className="text-[14px] font-medium text-[#5d5470]">{o.name}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* How it works */}
          <section className="flex flex-col gap-8">
            <motion.h2 {...fadeUp} className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">How it works</motion.h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <motion.div key={s.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] bg-white p-6 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.18)]">
                  <span className="text-[13px] font-bold tracking-[1.65px] text-[#5c32a6]">0{i + 1}</span>
                  <h3 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{s.title}</h3>
                  <p className="text-[16px] leading-[24px] text-[#5d5470]">{s.text}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Example conversation */}
          <motion.section {...fadeUp} className="grid items-start gap-10 lg:grid-cols-[1fr_480px] lg:gap-[80px]">
            <div className="flex flex-col gap-4">
              <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">Ask it anything about the work</h2>
              <p className="text-[17px] leading-[28px] text-[#5d5470]">
                An example of a real conversation. Try it yourself with the orb in the corner of
                this page, or open the full Project Chat in its own tab.
              </p>
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-[100px] border border-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-[#5c32a6] transition-colors hover:bg-[#5c32a6] hover:text-white"
              >
                Open Toki Moki — Project Chat ↗
              </a>
            </div>
            <div className="flex min-h-[320px] flex-col gap-3 rounded-[22px] bg-[#20182d] p-5 sm:p-6" aria-label="Example conversation">
              {CHAT.slice(0, shown).map((m, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-[16px] px-4 py-3 text-[15px] leading-[22px] ${
                    m.from === "user" ? "self-end bg-[#7c3aed] text-white" : "self-start bg-white/10 text-[#f0e5ff]"
                  }`}
                >
                  {m.text}
                </motion.p>
              ))}
              {shown >= CHAT.length && (
                <button
                  type="button"
                  onClick={() => setShown(0)}
                  className="mt-auto self-start rounded-[100px] border border-white/25 px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-white/10"
                >
                  Replay
                </button>
              )}
            </div>
          </motion.section>

          {/* Design decisions */}
          <section className="flex flex-col gap-8">
            <motion.h2 {...fadeUp} className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">Design decisions</motion.h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {DECISIONS.map((d) => (
                <motion.div key={d.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] border border-[#e2dbee] bg-white/60 p-6 sm:p-8">
                  <h3 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{d.title}</h3>
                  <p className="text-[16px] leading-[26px] text-[#5d5470]">{d.text}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-12 px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px]">
          <div>
            <a
              href="/#toki-moki"
              className="inline-flex items-center rounded-[100px] bg-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#3f2275]"
            >
              ← See more projects
            </a>
          </div>
          <ContactSection theme="portfolio" />
        </div>
      </div>
    </MotionConfig>
  );
}
