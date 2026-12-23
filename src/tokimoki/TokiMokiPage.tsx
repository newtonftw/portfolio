import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useMotionValue, useSpring } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.55, ease: EASE },
};

const LIVE_URL = "https://www.tokimoki.app/";

const PC_FEATURES = [
  { num: "01", title: "Projects keep context close", text: "Start a chat inside a project, so each conversation belongs to a clear area of work rather than one long, mixed inbox." },
  { num: "02", title: "Choose a model as needed", text: "Switch response models from the chat or settings. The selected model is visible, and the interface distinguishes it from a model that is currently responding." },
  { num: "03", title: "A calm, readable chat", text: "Assistant replies render Markdown. Starter prompts help begin an empty project chat, and Enter-to-send can be adjusted in settings." },
  { num: "04", title: "Your workspace, your look", text: "Light and dark themes are available. Model accents use a soft palette that fits the app's visual style." },
];

const PC_MODELS = [
  { name: "Nemotron 3.5 Lightning", note: "Default chat model", color: "#8b5cf6", tag: "Default" },
  { name: "Further", note: "Claude + Gemini collaboration and synthesis", color: "#ec4899", tag: "Multi-Model" },
  { name: "Gemini / GLM 5.3 Flash", note: "Direct provider routes", color: "#38bdf8", tag: "Direct API" },
  { name: "Toki Moki Sticky", note: "Powered by Liquid LFM3-1.7B", color: "#4ade80", tag: "Compact" },
  { name: "More choices", note: "Gemma, Muse Ember, ScaleDown Toolcall Fast, and Decider", color: "#f59e0b", tag: "Extended" },
];

const PC_STEPS = [
  { title: "Pick a project", text: "Select an existing project or create one." },
  { title: "Choose a model", text: "Set the response model for your next message." },
  { title: "Talk through the work", text: "The server routes the prompt and recent history to that model." },
];

const TECH_STACK = [
  { title: "Frontend", tag: "React 19 · TS", text: "React 19 builds the interactive chat interface. TypeScript provides typed application code, and TSX combines components and UI markup." },
  { title: "Styling and motion", tag: "Tailwind 4 · Motion", text: "Tailwind CSS 4 utilities and a small global stylesheet provide the visual system. Motion adds interface transitions, and Lucide supplies icons." },
  { title: "Build and development", tag: "Vite", text: "Vite serves the frontend and creates the production bundle. TypeScript build checks validate client and server code." },
  { title: "Server", tag: "Node · Express 5", text: "Node.js runs the TypeScript chat service. Express 5 hosts the local API, and Vercel serverless functions expose the deployed chat and health endpoints." },
];

const TECH_PATH = [
  { title: "Chat UI", note: "prompt + history" },
  { title: "POST /api/chat", note: "mode + project" },
  { title: "Server router", note: "validate + route" },
  { title: "AI provider", note: "key stays server-side" },
  { title: "Chat UI", note: "render reply" },
];

const TECH_ROUTES = [
  { title: "OpenRouter", color: "#8b5cf6", text: "Nemotron (default), Gemma, Muse Ember, GLM, Toki Moki Sticky and other listed modes. Uses OpenRouter Chat Completions through a shared server-side key; Decider uses the Decisions API." },
  { title: "Puter / Further", color: "#ec4899", text: "Further calls Claude and Gemini models through Puter, then makes another Puter call to synthesize their candidate answers." },
  { title: "Google", color: "#38bdf8", text: "Gemini-only mode calls the Google Gemini generateContent API directly." },
  { title: "Ollama Cloud", color: "#4ade80", text: "GLM 5.3 Flash mode calls the Ollama Cloud chat API directly." },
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
  { name: "Portfolio", color: "#5c32a6", vibe: "Deep violet studio guide across the home & Toki Moki pages." },
  { name: "Flex", color: "#282828", vibe: "Minimal charcoal finish matching the SaaS workflow dashboard." },
  { name: "Local Grocer", color: "#217a4b", vibe: "Fresh market green blended with the neighborhood delivery app." },
  { name: "First Show", color: "#22c55e", vibe: "Electric cinema green glowing across the movie booking case study." },
  { name: "HealthEase", color: "#3f6ac2", vibe: "Calm clinical blue anchored in the healthcare experience." },
];

const CHAT = [
  { from: "user", text: "What is Flex designed to solve?" },
  { from: "toki", text: "Flex is a B2B dashboard for no-code AI workflows. It gives teams one place to watch health, spend and failed runs, so surprise AI bills and silent failures stop being surprises." },
  { from: "user", text: "Open the Local Grocer project page" },
  { from: "toki", text: "Opening the Local Grocer project page..." },
] as const;

function InteractiveOrb({
  color,
  size = 160,
  eyeX,
  eyeY,
  talking = false,
  onClick,
}: {
  color: string;
  size?: number;
  eyeX?: ReturnType<typeof useSpring>;
  eyeY?: ReturnType<typeof useSpring>;
  talking?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Interact with Toki Moki orb"
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      className="relative flex shrink-0 items-center justify-center rounded-full shadow-[0_24px_60px_-18px_rgba(92,50,166,0.55)] focus:outline-none"
      style={{
        width: size,
        height: size,
        background: color,
        transition: "background 0.35s ease",
      }}
    >
      {/* Pulsing ambient halo rings */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full border border-current opacity-25"
        style={{ borderColor: color }}
        animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0, 0.35] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full border opacity-15"
        style={{ borderColor: color }}
        animate={{ scale: [1, 1.24, 1], opacity: [0.22, 0, 0.22] }}
        transition={{ duration: 2.8, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="flex items-center gap-[18%]"
        style={{ marginTop: -size * 0.04, x: eyeX, y: eyeY }}
      >
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="block rounded-full bg-white"
            style={{ width: size * 0.12, height: size * 0.2 }}
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          />
        ))}
      </motion.div>
      <motion.span
        className="absolute rounded-full bg-white"
        style={{ width: size * 0.2, height: size * 0.055, bottom: size * 0.24 }}
        animate={
          talking
            ? { scaleY: [1, 2.5, 0.9, 2.2, 1], scaleX: [1, 0.85, 1.2, 0.9, 1] }
            : { scaleX: [1, 1.35, 0.9, 1.2, 1] }
        }
        transition={{ duration: talking ? 0.55 : 2.1, repeat: Infinity }}
      />
    </motion.button>
  );
}

function LiveChatDemo() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const currentMsg = CHAT[step];
  const isTyping = currentMsg?.from === "toki" && typed.length < currentMsg.text.length;

  useEffect(() => {
    if (step >= CHAT.length) return;
    const msg = CHAT[step];
    if (msg.from === "user") {
      const id = window.setTimeout(() => {
        setStep((s) => s + 1);
        setTyped("");
      }, 950);
      return () => window.clearTimeout(id);
    }

    if (typed.length < msg.text.length) {
      const id = window.setTimeout(() => {
        setTyped(msg.text.slice(0, typed.length + 3));
      }, 28);
      return () => window.clearTimeout(id);
    }

    const id = window.setTimeout(() => {
      setStep((s) => s + 1);
      setTyped("");
    }, 1050);
    return () => window.clearTimeout(id);
  }, [step, typed]);

  const replay = () => {
    setStep(0);
    setTyped("");
  };

  return (
    <div className="flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 bg-[#1a1326] shadow-[0_28px_70px_-20px_rgba(32,24,45,0.55)]">
      {/* Mini chat header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <InteractiveOrb color="#7c3aed" size={34} talking={isTyping} />
          <div>
            <p className="text-[13px] font-bold text-white">Toki Moki</p>
            <p className="text-[11px] text-[#c4b5fd]">
              {isTyping ? "Writing reply..." : "Portfolio guide"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={replay}
          className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[1px] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          Replay
        </button>
      </div>

      {/* Streaming message list */}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        {CHAT.slice(0, Math.min(step + 1, CHAT.length)).map((m, i) => {
          const isCurrentToki = i === step && m.from === "toki";
          const display = isCurrentToki ? typed : m.text;
          if (!display && i === step && m.from === "toki") return null;
          return (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25, ease: EASE }}
              className={`max-w-[85%] rounded-[18px] px-4 py-3 text-[14.5px] leading-[22px] ${
                m.from === "user"
                  ? "self-end bg-[#7c3aed] font-medium text-white"
                  : "self-start border border-white/10 bg-white/[0.08] text-[#f0e5ff]"
              }`}
            >
              {display}
              {isCurrentToki && isTyping && (
                <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#c084fc] align-middle" />
              )}
            </motion.p>
          );
        })}
      </div>
    </div>
  );
}

function FigmaFeatureCanvas() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-[#2f2b3a] bg-[#1a1822] shadow-[0_28px_70px_-24px_rgba(32,24,45,0.55)]">
      {/* Mini Figma-style top chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#23202d] px-4 py-2.5 text-[12px] text-white/75 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
          <span className="font-mono text-[11.5px] font-semibold text-white/90">
            Toki-Moki-Workspace.fig
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/70 sm:inline">
            Drag any frame
          </span>
          <span className="rounded-md bg-[#5c32a6]/40 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#e9d5ff]">
            100%
          </span>
        </div>
      </div>

      {/* Dotted infinite canvas */}
      <div
        className="relative p-6 sm:p-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        {/* Live animated multiplayer cursor */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-30 hidden items-start gap-1 lg:flex"
          animate={{
            left: ["22%", "64%", "58%", "24%", "22%"],
            top: ["24%", "28%", "68%", "70%", "24%"],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 2L6.8 14L8.6 8.6L14 6.8L2 2Z"
              fill="#a78bfa"
              stroke="#0a0a0b"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="mt-3 rounded-full bg-[#a78bfa] px-2 py-0.5 text-[10px] font-bold text-[#140b24] shadow-md">
            Toki Moki
          </span>
        </motion.div>

        {/* Draggable Figma artboard frames */}
        <div className="relative z-10 grid gap-7 sm:grid-cols-2 sm:gap-9">
          {PC_FEATURES.map((f, i) => {
            const isSelected = selectedIdx === i;
            return (
              <motion.div
                key={f.title}
                drag
                dragMomentum={false}
                dragElastic={0.12}
                dragConstraints={{ left: -24, right: 24, top: -20, bottom: 20 }}
                onMouseDown={() => setSelectedIdx(i)}
                onHoverStart={() => setSelectedIdx(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
                whileDrag={{ scale: 1.03, zIndex: 40 }}
                className="relative cursor-grab active:cursor-grabbing"
              >
                {/* Figma frame label floating above top-left corner */}
                <div
                  className={`mb-1.5 flex items-center justify-between text-[11px] font-mono ${
                    isSelected ? "text-[#c084fc]" : "text-white/45"
                  }`}
                >
                  <span>Frame {f.num} · {f.title.split(" ")[0]}</span>
                  <span>360 × Auto</span>
                </div>

                {/* Artboard body with Figma selection border & corner handles */}
                <div
                  className={`relative rounded-[14px] border p-6 transition-colors ${
                    isSelected
                      ? "border-[#a78bfa] bg-[#252134] shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_20px_44px_-16px_rgba(0,0,0,0.6)]"
                      : "border-white/15 bg-[#201d2b] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]"
                  }`}
                >
                  {isSelected && (
                    <>
                      <span aria-hidden="true" className="absolute -left-1 -top-1 size-2 bg-white border border-[#a78bfa]" />
                      <span aria-hidden="true" className="absolute -right-1 -top-1 size-2 bg-white border border-[#a78bfa]" />
                      <span aria-hidden="true" className="absolute -left-1 -bottom-1 size-2 bg-white border border-[#a78bfa]" />
                      <span aria-hidden="true" className="absolute -right-1 -bottom-1 size-2 bg-white border border-[#a78bfa]" />
                    </>
                  )}
                  <h4 className="text-[20px] font-bold tracking-[-0.4px] text-white sm:text-[22px]">
                    {f.title}
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-[24px] text-[#c7c0d8]">
                    {f.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function TokiMokiPage() {
  const [heroOrbIdx, setHeroOrbIdx] = useState(0);
  const [activeModel, setActiveModel] = useState(0);
  const [activeOrb, setActiveOrb] = useState(0);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 220, damping: 20 });
  const eyeY = useSpring(rawEyeY, { stiffness: 220, damping: 20 });

  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#f7f4fc";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawEyeX.set(nx * 18);
    rawEyeY.set(ny * 12);
  };

  const heroOrb = ORBS[heroOrbIdx];
  const selectedModel = PC_MODELS[activeModel];
  const selectedMood = ORBS[activeOrb];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#f7f4fc]">
        {/* Animated drifting ambient glows */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <motion.div
            className="absolute -inset-16 will-change-transform"
            style={{
              background:
                "radial-gradient(50% 42% at 86% 12%, rgba(167,139,250,0.32) 0%, transparent 70%)",
            }}
            animate={{ x: [0, -35, 18, 0], y: [0, 28, -14, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -inset-16 will-change-transform"
            style={{
              background:
                "radial-gradient(48% 42% at 12% 72%, rgba(236,72,153,0.16) 0%, transparent 70%)",
            }}
            animate={{ x: [0, 32, -16, 0], y: [0, -24, 16, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <BackToTop variant="purple" />
        <SiteNav active="toki-moki" base="/" theme="portfolio" />

        <main className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-20 px-4 pb-10 pt-10 sm:gap-28 sm:px-8 sm:pb-14 sm:pt-14 lg:gap-[128px] lg:px-[80px] lg:pt-20">
          {/* Interactive Hero with Cursor-Tracking Orb */}
          <motion.section
            {...fadeUp}
            onMouseMove={handleHeroMove}
            onMouseLeave={() => {
              rawEyeX.set(0);
              rawEyeY.set(0);
            }}
            className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-center"
          >
            <div className="max-w-[820px]">
              <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.8px] text-[#5c32a6] sm:text-[13px]">
                <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#5c32a6]" />
                AI · 05 / 05
              </p>
              <h1 className="mt-4 bg-gradient-to-r from-[#20182d] via-[#5c32a6] to-[#8b5cf6] bg-clip-text text-6xl font-bold leading-[1.02] tracking-[-2.5px] text-transparent sm:text-7xl lg:text-[102px] lg:tracking-[-4.5px]">
                Toki Moki
              </h1>
              <p className="mt-5 text-[17px] leading-[28px] text-[#5d5470] sm:text-[21px] sm:leading-[32px]">
                One character, two products: <strong className="font-semibold text-[#20182d]">Toki Moki Project Chat</strong>, a project-first AI workspace, and the live AI guide across this portfolio.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#project-chat"
                  className="inline-flex items-center rounded-full bg-[#5c32a6] px-6 py-3 text-[15px] font-bold text-white transition-all hover:bg-[#3f2275] hover:shadow-[0_12px_28px_-10px_rgba(92,50,166,0.7)]"
                >
                  01 · Project Chat
                </a>
                <a
                  href="#assistant"
                  className="inline-flex items-center rounded-full border border-[#5c32a6]/40 bg-white/70 px-6 py-3 text-[15px] font-bold text-[#5c32a6] backdrop-blur-sm transition-colors hover:bg-[#5c32a6] hover:text-white"
                >
                  02 · Portfolio assistant
                </a>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-4 self-center lg:pr-8"
            >
              <InteractiveOrb
                color={heroOrb.color}
                size={176}
                eyeX={eyeX}
                eyeY={eyeY}
                onClick={() => setHeroOrbIdx((i) => (i + 1) % ORBS.length)}
              />
              <span className="rounded-full border border-[#e2dbee] bg-white/85 px-4 py-1.5 text-[12px] font-semibold text-[#5d5470] shadow-sm">
                Tap me · Mood: <strong className="text-[#20182d]">{heroOrb.name}</strong>
              </span>
            </motion.div>
          </motion.section>

          {/* PART 1 — Project Chat */}
          <section id="project-chat" className="flex flex-col gap-16 sm:gap-24 lg:gap-[104px]">
            <motion.div {...fadeUp} className="flex max-w-[900px] flex-col gap-4">
              <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">
                01 / Toki Moki Project Chat · Product overview 2026
              </p>
              <h2 className="text-[36px] font-bold leading-[1.06] tracking-[-1.5px] text-[#20182d] sm:text-[56px] lg:text-[64px]">
                A home for project-focused AI conversations.
              </h2>
              <p className="text-[17px] leading-[28px] text-[#5d5470] sm:text-[19px]">
                Toki Moki is a project-first AI chat workspace. It keeps conversations organized around the work they support, while letting you choose an AI model for the task at hand.
              </p>
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#5c32a6] px-6 py-3 text-[15px] font-bold text-white transition-all hover:scale-[1.02] hover:bg-[#3f2275]"
              >
                Open Toki Moki — Project Chat ↗
              </a>
            </motion.div>

            {/* Animated "The simple idea" flow with moving pulse */}
            <motion.div
              {...fadeUp}
              className="relative overflow-hidden rounded-[28px] bg-[#1a1326] p-7 text-white shadow-[0_28px_70px_-24px_rgba(32,24,45,0.65)] sm:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full opacity-35"
                style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)" }}
              />
              <span className="relative z-10 text-[12px] font-bold uppercase tracking-[1.8px] text-[#c4b5fd]">
                The simple idea
              </span>
              <div className="relative z-10 mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                {["Projects", "Conversations", "The right model"].map((label, i) => (
                  <div key={label} className="flex items-center gap-4 sm:gap-6">
                    <motion.span
                      whileHover={{ y: -3, scale: 1.03 }}
                      className="rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-3 text-[20px] font-bold tracking-[-0.4px] sm:text-[28px]"
                    >
                      {label}
                    </motion.span>
                    {i < 2 && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ x: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.6, delay: i * 0.3, repeat: Infinity }}
                        className="text-[28px] font-bold text-[#c084fc]"
                      >
                        →
                      </motion.span>
                    )}
                  </div>
                ))}
              </div>
              <p className="relative z-10 mt-6 text-[16px] leading-[26px] text-[#e9d5ff]">
                One workspace. Different ways to think through the work.
              </p>
            </motion.div>

            {/* Designed around your work — Interactive Figma Canvas */}
            <div className="flex flex-col gap-8">
              <motion.h3 {...fadeUp} className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">
                Designed around your work
              </motion.h3>
              <FigmaFeatureCanvas />
            </div>

            {/* Interactive Model Menu Switcher */}
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <motion.div {...fadeUp} className="flex flex-col gap-4 lg:col-span-5">
                <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">
                  A flexible model workspace
                </h3>
                <p className="text-[17px] leading-[28px] text-[#5d5470]">
                  Click or hover any route to inspect how Toki Moki connects your prompt to different model families.
                </p>

                {/* Live highlighted model card */}
                <div className="mt-2 overflow-hidden rounded-[22px] border border-[#e2dbee] bg-white p-6 shadow-sm">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedModel.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-2"
                    >
                      <span
                        className="w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[1.2px] text-white"
                        style={{ backgroundColor: selectedModel.color }}
                      >
                        {selectedModel.tag}
                      </span>
                      <h4 className="mt-1 text-[20px] font-bold text-[#20182d]">
                        {selectedModel.name}
                      </h4>
                      <p className="text-[15px] text-[#5d5470]">{selectedModel.note}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="rounded-[18px] border border-amber-200 bg-amber-50 px-5 py-4 text-[14px] leading-[22px] text-[#6b4d13]">
                  Due to credit limitations, responses may be intermittent for Claude Fable 5.2 + Gemini via Further, GLM 5.3 Flash via Ollama Cloud, and Gemini via Google API.
                </p>
              </motion.div>

              <div className="flex flex-col gap-3 lg:col-span-7" aria-label="Examples in the model menu">
                {PC_MODELS.map((m, i) => {
                  const isActive = i === activeModel;
                  return (
                    <motion.button
                      key={m.name}
                      type="button"
                      onMouseEnter={() => setActiveModel(i)}
                      onClick={() => setActiveModel(i)}
                      whileHover={{ x: 6 }}
                      className={`flex items-center justify-between gap-4 rounded-[20px] border px-6 py-5 text-left transition-all ${
                        isActive
                          ? "border-[#5c32a6]/45 bg-white shadow-[0_14px_30px_-14px_rgba(92,50,166,0.3)]"
                          : "border-[#e2dbee] bg-white/55 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className="size-3 shrink-0 rounded-full"
                          style={{
                            backgroundColor: m.color,
                            boxShadow: isActive ? `0 0 14px ${m.color}` : "none",
                          }}
                        />
                        <span className="text-[16px] font-bold text-[#20182d]">{m.name}</span>
                      </div>
                      <span className="hidden text-[14px] text-[#5d5470] sm:inline">{m.note}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* How a chat works */}
            <div className="flex flex-col gap-8">
              <motion.h3 {...fadeUp} className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">
                How a chat works
              </motion.h3>
              <div className="grid gap-5 sm:grid-cols-3">
                {PC_STEPS.map((st, i) => (
                  <motion.div
                    key={st.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: i * 0.1, ease: EASE }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col gap-3 rounded-[22px] border border-[#e2dbee] bg-white p-6 shadow-sm sm:p-8"
                  >
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#efe9fa] text-[13px] font-bold text-[#5c32a6]">
                      0{i + 1}
                    </span>
                    <h4 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{st.title}</h4>
                    <p className="text-[16px] leading-[24px] text-[#5d5470]">{st.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Animated Request Pipeline */}
            <div className="flex flex-col gap-8">
              <motion.div {...fadeUp} className="flex max-w-[860px] flex-col gap-3">
                <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">
                  Technical overview · Request flow
                </p>
                <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-1px] text-[#20182d] sm:text-[40px]">
                  How a message reaches an AI
                </h3>
                <p className="text-[17px] leading-[28px] text-[#5d5470]">
                  In local development, Vite proxies /api requests to the local Node server. On Vercel, API functions handle the request. The server validates input, selects the configured provider, and returns a single non-streamed answer.
                </p>
              </motion.div>

              <div className="relative overflow-hidden rounded-[26px] bg-[#1a1326] p-6 sm:p-8">
                {/* Animated traveling pulse behind pipeline cards */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 hidden h-[3px] w-32 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#c084fc] to-transparent lg:block"
                  animate={{ left: ["-10%", "105%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                />
                <ol className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {TECH_PATH.map((st, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.4, delay: i * 0.08, ease: EASE }}
                      className="flex flex-col gap-1.5 rounded-[18px] border border-white/12 bg-white/[0.06] px-5 py-5 text-white backdrop-blur-sm"
                    >
                      <span className="font-mono text-[11px] font-bold tracking-[1.4px] text-[#c084fc]">
                        0{i + 1}
                      </span>
                      <span className="text-[17px] font-bold tracking-[-0.3px]">{st.title}</span>
                      <span className="text-[13.5px] text-[#e9d5ff]">{st.note}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Tech Stack & Routes */}
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="flex flex-col gap-5">
                <h3 className="text-[26px] font-bold tracking-[-0.8px] text-[#20182d] sm:text-[32px]">
                  What the app is built with
                </h3>
                <div className="grid gap-4">
                  {TECH_STACK.map((t) => (
                    <motion.div
                      key={t.title}
                      {...fadeUp}
                      className="rounded-[20px] border border-[#e2dbee] bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[18px] font-bold text-[#20182d]">{t.title}</h4>
                        <span className="rounded-full bg-[#efe9fa] px-3 py-0.5 text-[11px] font-bold text-[#5c32a6]">
                          {t.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-[14.5px] leading-[23px] text-[#5d5470]">{t.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <h3 className="text-[26px] font-bold tracking-[-0.8px] text-[#20182d] sm:text-[32px]">
                  One chat UI, multiple AI routes
                </h3>
                <div className="grid gap-4">
                  {TECH_ROUTES.map((r) => (
                    <motion.div
                      key={r.title}
                      {...fadeUp}
                      className="rounded-[20px] border border-[#e2dbee] bg-white p-5 shadow-sm"
                      style={{ borderLeftWidth: 4, borderLeftColor: r.color }}
                    >
                      <h4 className="text-[18px] font-bold text-[#20182d]">{r.title}</h4>
                      <p className="mt-2 text-[14.5px] leading-[23px] text-[#5d5470]">{r.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Three-Call Further Synthesis Diagram */}
            <motion.div
              {...fadeUp}
              className="flex flex-col gap-8 rounded-[28px] border border-[#e2dbee] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(32,24,45,0.2)] sm:p-10"
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#ec4899]">
                  How Further works
                </p>
                <h3 className="mt-2 text-[28px] font-bold tracking-[-1px] text-[#20182d] sm:text-[38px]">
                  A three-call collaboration
                </h3>
              </div>

              <div className="grid items-center gap-4 lg:grid-cols-3">
                {FURTHER_STEPS.map((f, i) => (
                  <motion.div
                    key={f.title}
                    whileHover={{ y: -4 }}
                    className={`flex flex-col gap-3 rounded-[22px] p-6 ${
                      i === 2
                        ? "bg-[#1a1326] text-white"
                        : "border border-[#e2dbee] bg-[#f7f4fc] text-[#20182d]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[12px] font-bold ${
                          i === 2 ? "text-[#ec4899]" : "text-[#5c32a6]"
                        }`}
                      >
                        CALL 0{i + 1}
                      </span>
                      <motion.span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: i === 0 ? "#8b5cf6" : i === 1 ? "#38bdf8" : "#ec4899" }}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1.8, delay: i * 0.4, repeat: Infinity }}
                      />
                    </div>
                    <h4 className="text-[20px] font-bold tracking-[-0.4px]">{f.title}</h4>
                    <p
                      className={`text-[14.5px] leading-[23px] ${
                        i === 2 ? "text-[#e9d5ff]" : "text-[#5d5470]"
                      }`}
                    >
                      {f.text}
                    </p>
                  </motion.div>
                ))}
              </div>
              <p className="text-[15px] leading-[24px] text-[#5d5470]">
                Further is the app&apos;s coordination and synthesis mode, not a separate foundation model. It needs a server-side Puter auth token to run.
              </p>
            </motion.div>

            {/* What to know */}
            <motion.div {...fadeUp} className="flex flex-col gap-5 rounded-[22px] border border-[#e2dbee] bg-[#efe9fa] p-6 sm:p-10">
              <h3 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d] sm:text-[28px]">
                What to know about this version
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <p className="text-[16px] leading-[26px] text-[#5d5470]">
                  The interface is built with React and TypeScript. It sends chat requests to a server endpoint, which routes them to the selected provider; provider credentials stay server-side. Replies are not streamed.
                </p>
                <p className="text-[16px] leading-[26px] text-[#5d5470]">
                  Projects and chats currently live in browser/session state rather than a user account or database. Authentication and persistent cloud chat storage are not part of this version.
                </p>
              </div>
            </motion.div>
          </section>

          {/* PART 2 — Portfolio Assistant */}
          <motion.section {...fadeUp} id="assistant" className="flex max-w-[860px] flex-col gap-4 border-t border-[#e2dbee] pt-16 sm:pt-24">
            <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6] sm:text-[13px]">
              02 / The portfolio assistant
            </p>
            <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[48px]">
              A small AI companion for this site
            </h2>
            <p className="text-[17px] leading-[28px] text-[#5d5470]">
              It answers questions about my work, opens project pages and starts an email to me, right from the portfolio.
            </p>
          </motion.section>

          {/* Facts */}
          <motion.section {...fadeUp} className="grid gap-px overflow-hidden rounded-[22px] bg-[#e2dbee] sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col gap-2 bg-white px-6 py-6">
                <span className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6]">{f.label}</span>
                <span className="text-[15.5px] leading-[24px] text-[#20182d]">{f.value}</span>
              </div>
            ))}
          </motion.section>

          {/* Interactive 5-Mood Orb Playground */}
          <motion.section
            {...fadeUp}
            className="flex flex-col gap-8 rounded-[28px] border border-[#e2dbee] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(32,24,45,0.2)] sm:p-10"
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-[30px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[42px]">
                One character, five colours
              </h2>
              <p className="text-[15px] text-[#5d5470]">
                Tap any orb to preview how Toki Moki adapts to every page.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-around gap-6 py-2">
              {ORBS.map((o, idx) => (
                <motion.div
                  key={o.name}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.6, delay: idx * 0.25, repeat: Infinity, ease: "easeInOut" }}
                  className="flex flex-col items-center gap-3"
                >
                  <div
                    className={`rounded-full p-2 transition-all ${
                      activeOrb === idx ? "ring-2 ring-offset-2" : ""
                    }`}
                    style={
                      activeOrb === idx
                        ? ({ "--tw-ring-color": o.color } as React.CSSProperties)
                        : undefined
                    }
                  >
                    <InteractiveOrb
                      color={o.color}
                      size={activeOrb === idx ? 94 : 80}
                      onClick={() => setActiveOrb(idx)}
                    />
                  </div>
                  <span
                    className={`text-[14px] ${
                      activeOrb === idx ? "font-bold text-[#20182d]" : "font-medium text-[#5d5470]"
                    }`}
                  >
                    {o.name}
                  </span>
                </motion.div>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMood.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 rounded-2xl px-5 py-4 text-[15px] font-medium text-white"
                style={{ backgroundColor: selectedMood.color }}
              >
                <span className="font-bold">{selectedMood.name}:</span>
                <span className="opacity-90">{selectedMood.vibe}</span>
              </motion.div>
            </AnimatePresence>
          </motion.section>

          {/* How it works */}
          <section className="flex flex-col gap-8">
            <motion.h2 {...fadeUp} className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">
              How it works
            </motion.h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col gap-3 rounded-[22px] border border-[#e2dbee] bg-white p-6 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.16)]"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#efe9fa] text-[12px] font-bold text-[#5c32a6]">
                    0{i + 1}
                  </span>
                  <h3 className="text-[22px] font-bold tracking-[-0.5px] text-[#20182d]">{s.title}</h3>
                  <p className="text-[15.5px] leading-[24px] text-[#5d5470]">{s.text}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Live Typing Example Conversation */}
          <motion.section {...fadeUp} className="grid items-center gap-10 lg:grid-cols-[1fr_500px] lg:gap-[72px]">
            <div className="flex flex-col gap-4">
              <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">
                Ask it anything about the work
              </h2>
              <p className="text-[17px] leading-[28px] text-[#5d5470]">
                Watch Toki Moki type back in real time. Try asking your own question using the live companion button in the corner of this page.
              </p>
            </div>
            <LiveChatDemo />
          </motion.section>

          {/* Design decisions */}
          <section className="flex flex-col gap-8">
            <motion.h2 {...fadeUp} className="text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#20182d] sm:text-[44px]">
              Design decisions
            </motion.h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {DECISIONS.map((d, i) => (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease: EASE }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col gap-3 rounded-[22px] border border-[#e2dbee] bg-white p-6 shadow-sm sm:p-8"
                >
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
              className="inline-flex items-center rounded-full bg-[#5c32a6] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#3f2275]"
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
