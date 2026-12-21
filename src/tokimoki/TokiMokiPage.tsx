import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: EASE },
};

const LIVE_URL = "https://www.tokimoki.app/";

const PC_FEATURES = [
  { title: "Projects keep context close", text: "Start a chat inside a project, so each conversation belongs to a clear area of work rather than one long, mixed inbox." },
  { title: "Choose a model as needed", text: "Switch response models from the chat or settings. The selected model is visible, and the interface distinguishes it from a model that is currently responding." },
  { title: "A calm, readable chat", text: "Assistant replies render Markdown. Starter prompts help begin an empty project chat, and Enter-to-send can be adjusted in settings." },
  { title: "Your workspace, your look", text: "Light and dark themes are available. Model accents use a soft palette that fits the app's visual style." },
];

const PC_MODELS = [
  { name: "Nemotron 3.5 Lightning", note: "Default chat model" },
  { name: "Further", note: "Claude + Gemini collaboration and synthesis" },
  { name: "Gemini / GLM 5.3 Flash", note: "Direct provider routes" },
  { name: "Toki Moki Sticky", note: "Powered by Liquid LFM3-1.7B" },
  { name: "More choices", note: "Gemma, Muse Ember, ScaleDown Toolcall Fast, and Decider" },
];

const PC_STEPS = [
  { title: "Pick a project", text: "Select an existing project or create one." },
  { title: "Choose a model", text: "Set the response model for your next message." },
  { title: "Talk through the work", text: "The server routes the prompt and recent history to that model." },
];

const TECH_STACK = [
  { title: "Frontend", text: "React 19 builds the interactive chat interface. TypeScript provides typed application code, and TSX combines components and UI markup." },
  { title: "Styling and motion", text: "Tailwind CSS 4 utilities and a small global stylesheet provide the visual system. Motion adds interface transitions, and Lucide supplies icons." },
  { title: "Build and development", text: "Vite serves the frontend and creates the production bundle. TypeScript build checks validate client and server code." },
  { title: "Server", text: "Node.js runs the TypeScript chat service. Express 5 hosts the local API, and Vercel serverless functions expose the deployed chat and health endpoints." },
];

const TECH_PATH = [
  { title: "Chat UI", note: "prompt + history" },
  { title: "POST /api/chat", note: "mode + project" },
  { title: "Server router", note: "validate + route" },
  { title: "AI provider", note: "key stays server-side" },
  { title: "Chat UI", note: "render reply" },
];

const TECH_ROUTES = [
  { title: "OpenRouter", text: "Nemotron (default), Gemma, Muse Ember, GLM, Toki Moki Sticky and other listed modes. Uses OpenRouter Chat Completions through a shared server-side key; Decider uses the Decisions API." },
  { title: "Puter / Further", text: "Further calls Claude and Gemini models through Puter, then makes another Puter call to synthesize their candidate answers." },
  { title: "Google", text: "Gemini-only mode calls the Google Gemini generateContent API directly." },
  { title: "Ollama Cloud", text: "GLM 5.3 Flash mode calls the Ollama Cloud chat API directly." },
];

const FURTHER_STEPS = [
  { title: "Same request goes to both", text: "Claude Fable and Gemini receive the user prompt and recent conversation history concurrently." },
  { title: "Each drafts independently", text: "Both models return a candidate answer. They are instructed to respond independently." },
  { title: "Further synthesizes", text: "A third model call receives the original request and both drafts, then produces one cohesive answer." },
];

const FACTS = [
  { label: "Role", value: "Concept, UX writing, UI design and front-end build" },
  { label: "Where it lives", value: "A floating button on every page of this portfolio" },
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
                AI · 05 / 05
              </p>
              <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-[-2px] text-[#20182d] sm:text-7xl lg:text-[96px] lg:tracking-[-4px]">
                Toki Moki
              </h1>
              <p className="mt-4 text-[16px] leading-[26px] text-[#5d5470] sm:mt-6 sm:text-[20px] sm:leading-[28px]">
                One character, two products: Toki Moki Project Chat, a project-first AI workspace, and the AI
                guide that lives on this portfolio.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <a href="#project-chat" className="inline-flex items-center rounded-[100px] bg-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#3f2275]">
                  01 · Project Chat
                </a>
                <a href="#assistant" className="inline-flex items-center rounded-[100px] border border-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-[#5c32a6] transition-colors hover:bg-[#5c32a6] hover:text-white">
                  02 · Portfolio assistant
                </a>
              </div>
            </div>
            <Orb color="#5c32a6" size={160} />
          </motion.section>

          {/* PART 1 — Project Chat */}
          <section id="project-chat" className="flex flex-col gap-16 sm:gap-24 lg:gap-[96px]">
            <motion.div {...fadeUp} className="flex max-w-[900px] flex-col gap-4">
              <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">01 / Toki Moki Project Chat · Product overview 2026</p>
              <h2 className="text-[36px] font-bold leading-[1.05] tracking-[-1.5px] text-[#20182d] sm:text-[56px] lg:text-[64px]">A home for project-focused AI conversations.</h2>
              <p className="text-[17px] leading-[28px] text-[#5d5470] sm:text-[19px]">
                Toki Moki is a project-first AI chat workspace. It keeps conversations organized
                around the work they support, while letting you choose an AI model for the task at hand.
              </p>
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-[100px] bg-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#3f2275]"
              >
                Toki Moki — Project Chat ↗
              </a>
            </motion.div>

            {/* The simple idea */}
            <motion.div {...fadeUp} className="flex flex-col gap-5 rounded-[22px] bg-[#20182d] p-6 text-white sm:p-10">
              <span className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#e4d4ff]">The simple idea</span>
              <div className="flex flex-wrap items-center gap-3 text-[22px] font-bold tracking-[-0.5px] sm:text-[32px]">
                <span>Projects</span><span aria-hidden="true" className="text-[#c084fc]">›</span>
                <span>Conversations</span><span aria-hidden="true" className="text-[#c084fc]">›</span>
                <span>The right model</span>
              </div>
              <p className="text-[16px] leading-[26px] text-[#f0e5ff]">One workspace. Different ways to think through the work.</p>
            </motion.div>

            {/* Designed around your work */}
            <div className="flex flex-col gap-8">
              <motion.h3 {...fadeUp} className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">Designed around your work</motion.h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {PC_FEATURES.map((f) => (
                  <motion.div key={f.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] bg-white p-6 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.18)] sm:p-8">
                    <h4 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{f.title}</h4>
                    <p className="text-[16px] leading-[26px] text-[#5d5470]">{f.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Models */}
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-[80px]">
              <motion.div {...fadeUp} className="flex flex-col gap-4">
                <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">A flexible model workspace</h3>
                <p className="text-[17px] leading-[28px] text-[#5d5470]">
                  Toki Moki connects its chat interface to several model routes. The model menu
                  includes general chat models, provider-specific options, and specialized experiences.
                </p>
              </motion.div>
              <motion.ul {...fadeUp} className="flex flex-col overflow-hidden rounded-[22px] border border-[#e2dbee] bg-white" aria-label="Examples in the model menu">
                {PC_MODELS.map((m, i) => (
                  <li key={m.name} className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${i ? "border-t border-[#e2dbee]" : ""}`}>
                    <span className="text-[16px] font-bold text-[#20182d]">{m.name}</span>
                    <span className="text-[15px] text-[#5d5470] sm:text-right">{m.note}</span>
                  </li>
                ))}
              </motion.ul>
              <motion.p {...fadeUp} className="rounded-[18px] border border-amber-200 bg-amber-50 px-5 py-4 text-[15px] leading-[24px] text-[#6b4d13] lg:col-start-2">
                Due to credit limitations, responses may be intermittent for Claude Fable 5.2 + Gemini via Further, GLM 5.3 Flash via Ollama Cloud, and Gemini via Google API.
              </motion.p>
            </div>

            {/* How a chat works */}
            <div className="flex flex-col gap-8">
              <motion.h3 {...fadeUp} className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">How a chat works</motion.h3>
              <div className="grid gap-5 sm:grid-cols-3">
                {PC_STEPS.map((st, i) => (
                  <motion.div key={st.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] border border-[#e2dbee] bg-white/60 p-6 sm:p-8">
                    <span className="text-[13px] font-bold tracking-[1.65px] text-[#5c32a6]">0{i + 1}</span>
                    <h4 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{st.title}</h4>
                    <p className="text-[16px] leading-[24px] text-[#5d5470]">{st.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical overview */}
            <div className="flex flex-col gap-16 sm:gap-20">
              <div className="flex flex-col gap-8">
                <motion.div {...fadeUp} className="flex max-w-[860px] flex-col gap-3">
                  <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">Technical overview · The technology</p>
                  <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">What the app is built with</h3>
                  <p className="text-[17px] leading-[28px] text-[#5d5470]">
                    Toki Moki is a project-first chat application. The browser interface organizes work
                    into projects and routes each chat message to a server-side AI service.
                  </p>
                </motion.div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {TECH_STACK.map((t) => (
                    <motion.div key={t.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] bg-white p-6 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.18)] sm:p-8">
                      <h4 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{t.title}</h4>
                      <p className="text-[16px] leading-[26px] text-[#5d5470]">{t.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <motion.div {...fadeUp} className="flex max-w-[860px] flex-col gap-3">
                  <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">How a message reaches an AI</h3>
                  <p className="text-[17px] leading-[28px] text-[#5d5470]">
                    In local development, Vite proxies /api requests to the local Node server. On
                    Vercel, API functions handle the request. The server validates input, selects the
                    configured provider, and returns a single non-streamed answer.
                  </p>
                </motion.div>
                <motion.ol {...fadeUp} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {TECH_PATH.map((st, i) => (
                    <li key={i} className="relative flex flex-col gap-1 rounded-[18px] bg-[#20182d] px-5 py-5 text-white">
                      <span className="text-[12px] font-bold tracking-[1.65px] text-[#c084fc]">0{i + 1}</span>
                      <span className="text-[17px] font-bold tracking-[-0.3px]">{st.title}</span>
                      <span className="text-[14px] text-[#f0e5ff]">{st.note}</span>
                    </li>
                  ))}
                </motion.ol>
              </div>

              <div className="flex flex-col gap-8">
                <motion.div {...fadeUp} className="flex max-w-[860px] flex-col gap-3">
                  <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">Model connections</p>
                  <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">One chat UI, multiple AI routes</h3>
                  <p className="text-[17px] leading-[28px] text-[#5d5470]">
                    The selected model mode determines the server route. OpenRouter serves several
                    choices through a shared server-side key; other modes connect to their respective
                    API services.
                  </p>
                </motion.div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {TECH_ROUTES.map((r) => (
                    <motion.div key={r.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] border border-[#e2dbee] bg-white/60 p-6 sm:p-8">
                      <h4 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{r.title}</h4>
                      <p className="text-[16px] leading-[26px] text-[#5d5470]">{r.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <motion.div {...fadeUp} className="flex max-w-[860px] flex-col gap-3">
                  <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">How Further works</p>
                  <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">A three-call collaboration</h3>
                </motion.div>
                <div className="grid gap-5 sm:grid-cols-3">
                  {FURTHER_STEPS.map((f, i) => (
                    <motion.div key={f.title} {...fadeUp} className="flex flex-col gap-3 rounded-[22px] bg-white p-6 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.18)] sm:p-8">
                      <span className="text-[13px] font-bold tracking-[1.65px] text-[#5c32a6]">0{i + 1}</span>
                      <h4 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{f.title}</h4>
                      <p className="text-[16px] leading-[24px] text-[#5d5470]">{f.text}</p>
                    </motion.div>
                  ))}
                </div>
                <motion.p {...fadeUp} className="max-w-[860px] text-[16px] leading-[26px] text-[#5d5470]">
                  Further is the app's coordination and synthesis mode, not a separate foundation model.
                  It needs a server-side Puter auth token to run.
                </motion.p>
              </div>
            </div>

            {/* What to know */}
            <motion.div {...fadeUp} className="flex flex-col gap-5 rounded-[22px] border border-[#e2dbee] bg-[#efe9fa] p-6 sm:p-10">
              <h3 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d] sm:text-[28px]">What to know about this version</h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <p className="text-[16px] leading-[26px] text-[#5d5470]">
                  The interface is built with React and TypeScript. It sends chat requests to a server
                  endpoint, which routes them to the selected provider; provider credentials stay
                  server-side. Replies are not streamed.
                </p>
                <p className="text-[16px] leading-[26px] text-[#5d5470]">
                  Projects and chats currently live in browser/session state rather than a user account
                  or database. Authentication and persistent cloud chat storage are not part of this version.
                </p>
              </div>
            </motion.div>
          </section>

          {/* PART 2 — portfolio assistant */}
          <motion.section {...fadeUp} id="assistant" className="flex max-w-[860px] flex-col gap-4 border-t border-[#e2dbee] pt-16 sm:pt-24">
            <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">02 / The portfolio assistant</p>
            <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">A small AI companion for this site</h2>
            <p className="text-[17px] leading-[28px] text-[#5d5470]">
              It answers questions about my work, opens project pages and starts an email to me, right
              from the portfolio.
            </p>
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
                this page.
              </p>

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
        <SiteFooter theme="tokimoki" />
      </div>
    </MotionConfig>
  );
}
