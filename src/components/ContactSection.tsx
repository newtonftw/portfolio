import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

export type ContactTheme = "portfolio" | "flex" | "localgrocer" | "firstshow" | "healthease" | "format" | "eatin";

const CONTACT_THEMES: Record<
  ContactTheme,
  {
    bg: string;
    border?: string;
    eyebrow: string;
    subtitle: string;
    divider: string;
    emailBtn: string;
    tokiBtn: string;
  }
> = {
  portfolio: {
    bg: "linear-gradient(145.48deg, rgb(36, 23, 56) 0%, rgb(76, 39, 133) 100%)",
    eyebrow: "text-[#e4d4ff]",
    subtitle: "text-[#f0e5ff]",
    divider: "bg-[#bea7e861]",
    emailBtn: "bg-white text-[#241738]",
    tokiBtn: "border-[#c084fc]/50 bg-[#5c32a6]/60 text-white shadow-[0_0_20px_rgba(192,132,252,0.3)] hover:bg-[#5c32a6]/85",
  },
  flex: {
    bg: "linear-gradient(145.48deg, #18181b 0%, #282828 100%)",
    eyebrow: "text-[#d4d4d8]",
    subtitle: "text-[#a1a1aa]",
    divider: "bg-white/15",
    emailBtn: "bg-white text-[#18181b]",
    tokiBtn: "border-white/25 bg-[#3f3f46]/70 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)] hover:bg-[#3f3f46]",
  },
  localgrocer: {
    bg: "linear-gradient(145.48deg, #134030 0%, #217a4b 100%)",
    eyebrow: "text-[#bef264]",
    subtitle: "text-[#dcfce7]",
    divider: "bg-[#bef264]/30",
    emailBtn: "bg-white text-[#134030]",
    tokiBtn: "border-[#91be44]/50 bg-[#134030]/75 text-white shadow-[0_0_20px_rgba(145,190,68,0.28)] hover:bg-[#134030]",
  },
  firstshow: {
    bg: "linear-gradient(145.48deg, #121210 0%, #1f261e 100%)",
    border: "border border-[#4ade5a]/25",
    eyebrow: "text-[#4ade5a]",
    subtitle: "text-[#a9b2a9]",
    divider: "bg-[#4ade5a]/20",
    emailBtn: "bg-[#4ade5a] text-[#191816]",
    tokiBtn: "border-[#4ade5a]/45 bg-[#22c55e]/20 text-white shadow-[0_0_20px_rgba(74,222,90,0.25)] hover:bg-[#22c55e]/35",
  },
  healthease: {
    bg: "linear-gradient(145.48deg, #172554 0%, #2b4c9b 100%)",
    eyebrow: "text-[#93c5fd]",
    subtitle: "text-[#dbeafe]",
    divider: "bg-[#93c5fd]/25",
    emailBtn: "bg-white text-[#172554]",
    tokiBtn: "border-[#38bdf8]/50 bg-[#3f6ac2]/60 text-white shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:bg-[#3f6ac2]/85",
  },
  format: {
    bg: "linear-gradient(145.48deg, #0d0d0f 0%, #1c1c21 100%)",
    border: "border border-white/15",
    eyebrow: "text-[#a1a1aa]",
    subtitle: "text-[#d4d4d8]",
    divider: "bg-white/15",
    emailBtn: "bg-white text-[#0a0a0b]",
    tokiBtn: "border-white/30 bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.14)] hover:bg-white/20",
  },
  eatin: {
    bg: "linear-gradient(145.48deg, #151823 0%, #3d2c12 100%)",
    border: "border border-[#e59a2e]/30",
    eyebrow: "text-[#f3ecdc]",
    subtitle: "text-[#d5d0c3]",
    divider: "bg-[#e59a2e]/25",
    emailBtn: "bg-[#e59a2e] text-[#151823]",
    tokiBtn: "border-[#e59a2e]/50 bg-[#e59a2e]/20 text-white shadow-[0_0_20px_rgba(229,154,46,0.3)] hover:bg-[#e59a2e]/35",
  },
};

const STATUS_STICKERS = [
  "OPEN FOR PROJECTS ✦",
  "REPLYING FAST ⚡",
  "LET’S BUILD SOMETHING COOL ◈",
  "COFFEE & IDEAS WELCOME ☕",
] as const;

const MARQUEE_TAGS = [
  "PRODUCT DESIGN",
  "DESIGN SYSTEMS",
  "BRANDING & MERCH",
  "INTERACTIVE PROTOTYPES",
  "AI INTERFACES",
  "WEB EXPERIENCES",
] as const;

const CONFETTI_PIECES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 54 + (i % 3) * 26;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 14,
    rotate: (i % 2 === 0 ? 1 : -1) * (90 + i * 22),
    color: ["#c084fc", "#4ade5a", "#38bdf8", "#fbbf24", "#fb7185", "#ffffff"][i % 6],
  };
});

export default function ContactSection({ theme = "portfolio" }: { theme?: ContactTheme }) {
  const t = CONTACT_THEMES[theme];
  const cardRef = useRef<HTMLElement>(null);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);
  const [burstId, setBurstId] = useState(0);
  const [buddyExcited, setBuddyExcited] = useState(false);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const spotY = useSpring(rawY, { stiffness: 180, damping: 24 });
  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);
  const smoothEyeX = useSpring(eyeX, { stiffness: 260, damping: 22 });
  const smoothEyeY = useSpring(eyeY, { stiffness: 260, damping: 22 });

  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState<"name" | "email" | "subject" | "message" | "confirm" | "done">("name");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ from: "toki" | "user"; text: string }>>([]);
  const [sending, setSending] = useState(false);

  function triggerBurst() {
    setBurstId((n) => n + 1);
    setBuddyExcited(true);
    window.setTimeout(() => setBuddyExcited(false), 950);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    rawX.set(lx);
    rawY.set(ly);
    const nx = ((lx / rect.width) - 0.5) * 2;
    const ny = ((ly / rect.height) - 0.5) * 2;
    eyeX.set(Math.max(-5, Math.min(5, nx * 5)));
    eyeY.set(Math.max(-4, Math.min(4, ny * 4)));
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText("indrajeet.kumar06092003@gmail.com");
    } catch {
      // Fallback ignored in restricted environments
    }
    setCopied(true);
    triggerBurst();
    window.setTimeout(() => setCopied(false), 1800);
  }

  function openTokiChat() {
    triggerBurst();
    setModalOpen(true);
    setStep("name");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setInput("");
    setSending(false);
    setMessages([
      {
        from: "toki",
        text: "Hi! I'm Toki Moki. What's your name?",
      },
    ]);
  }

  useEffect(() => {
    const onOpenEmail = () => openTokiChat();
    window.addEventListener("open-toki-moki-email", onOpenEmail);
    return () => window.removeEventListener("open-toki-moki-email", onOpenEmail);
  }, []);

  async function handleChatSubmit(e: FormEvent) {
    e.preventDefault();
    const val = input.trim();
    if (!val || sending) return;

    const nextMessages = [...messages, { from: "user" as const, text: val }];
    setInput("");

    if (step === "name") {
      setName(val);
      setStep("email");
      setMessages([
        ...nextMessages,
        { from: "toki", text: `Nice to meet you, ${val}! What's your email address?` },
      ]);
    } else if (step === "email") {
      setEmail(val);
      setStep("subject");
      setMessages([
        ...nextMessages,
        { from: "toki", text: "Got it! What's the subject of your email?" },
      ]);
    } else if (step === "subject") {
      setSubject(val);
      setStep("message");
      setMessages([
        ...nextMessages,
        { from: "toki", text: "Great. Now write your email message for Indrajeet." },
      ]);
    } else if (step === "message") {
      setMessage(val);
      setStep("confirm");
      setMessages([
        ...nextMessages,
        { from: "toki", text: 'Ready! Write "send" to send it to Indrajeet.' },
      ]);
    } else if (step === "confirm") {
      if (val.toLowerCase() !== "send") {
        setMessages([
          ...nextMessages,
          { from: "toki", text: 'Please write "send" to send your email to Indrajeet.' },
        ]);
        return;
      }

      setMessages(nextMessages);
      setSending(true);
      try {
        const res = await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };
        if (!res.ok) {
          setMessages((prev) => [
            ...prev,
            { from: "toki", text: data.error || "Sorry, something went wrong sending the email." },
          ]);
        } else {
          setStep("done");
          setMessages((prev) => [
            ...prev,
            { from: "toki", text: "Sent! Your email has been delivered to Indrajeet." },
          ]);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          { from: "toki", text: "Could not reach the email service. Please try again." },
        ]);
      } finally {
        setSending(false);
      }
    }
  }

  return (
    <section
      ref={cardRef}
      id="contact"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        eyeX.set(0);
        eyeY.set(0);
      }}
      onPointerMove={handlePointerMove}
      className={`relative flex flex-col gap-8 overflow-hidden rounded-[26px] sm:rounded-[32px] p-6 sm:p-10 lg:p-12 ${t.border ?? ""}`}
      data-node-id="14:4"
      style={{ backgroundImage: t.bg }}
    >
      <style>{`
        @keyframes contact-ticker {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        .contact-ticker-track {
          animation: contact-ticker 22s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-ticker-track {
            animation: none;
          }
        }
      `}</style>

      {/* Moving colorful aurora blobs behind the contact bento (full-bleed so no box edge shows) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -inset-16 opacity-65 will-change-transform md:blur-2xl"
          style={{
            background:
              "radial-gradient(60% 60% at 15% 20%, rgba(192,132,252,0.52) 0%, rgba(192,132,252,0.14) 45%, transparent 72%)",
          }}
          animate={{ x: [0, 36, -12, 0], y: [0, 22, -14, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -inset-16 opacity-60 will-change-transform md:blur-2xl"
          style={{
            background:
              "radial-gradient(60% 60% at 88% 85%, rgba(56,189,248,0.48) 0%, rgba(56,189,248,0.12) 45%, transparent 72%)",
          }}
          animate={{ x: [0, -32, 12, 0], y: [0, -24, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Interactive mouse-following glow spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[220px] -top-[220px] size-[440px] rounded-full blur-3xl transition-opacity duration-300"
        style={{
          x: spotX,
          y: spotY,
          opacity: hovered ? 0.25 : 0,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(192,132,252,0.35) 38%, transparent 72%)",
        }}
      />

      {/* Confetti burst */}
      <AnimatePresence>
        {burstId > 0 && (
          <div
            key={burstId}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-30"
          >
            {CONFETTI_PIECES.map((piece) => (
              <motion.span
                key={piece.id}
                className="absolute block size-2.5 rounded-[3px]"
                style={{ backgroundColor: piece.color }}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
                animate={{
                  x: piece.x,
                  y: piece.y,
                  scale: 0.25,
                  opacity: 0,
                  rotate: piece.rotate,
                }}
                transition={{ duration: 0.72, ease: "easeOut" }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Centered big headline + clickable rotating sticker pill */}
      <div className="relative z-10 flex flex-col items-center gap-4 text-center">
        <motion.button
          type="button"
          whileHover={{ rotate: -2, scale: 1.05 }}
          whileTap={{ scale: 0.94, rotate: 2 }}
          onClick={() => {
            setStatusIdx((prev) => (prev + 1) % STATUS_STICKERS.length);
            triggerBurst();
          }}
          className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[1.4px] text-white backdrop-blur-md transition-colors hover:bg-white/25"
        >
          <span className="size-2 rounded-full bg-[#4ade5a] shadow-[0_0_8px_#4ade5a]" />
          {STATUS_STICKERS[statusIdx]}
        </motion.button>

        <h2 className="font-bold leading-[1.04] text-[38px] sm:text-6xl lg:text-[74px] text-white tracking-[-2px] lg:tracking-[-3.8px]">
          Let’s work together.
        </h2>
      </div>

      {/* 3 Colorful Playful Bento Action Tiles */}
      <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Tile 1: Email + Copy */}
        <motion.div
          whileHover={{ y: -6, rotate: -1 }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
          className="flex min-h-[210px] flex-col justify-between rounded-[24px] p-6 text-white shadow-[0_20px_50px_-18px_rgba(14,165,233,0.55)]"
          style={{
            background: "linear-gradient(140deg, #0ea5e9 0%, #6366f1 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.2px]">
              01 · Direct Mail
            </span>
            <span className="text-[22px]" aria-hidden="true">↗</span>
          </div>
          <div className="my-4">
            <h3 className="text-[26px] font-bold leading-tight tracking-[-0.02em]">
              Email me
            </h3>
            <p className="mt-1 break-all text-[13px] text-white/85">
              indrajeet.kumar06092003@gmail.com
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="mailto:indrajeet.kumar06092003@gmail.com"
              className="rounded-full bg-white px-4 py-2 text-[13.5px] font-bold text-[#1e1b4b] transition-transform hover:scale-[1.04]"
            >
              Email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-full border border-white/35 bg-white/15 px-4 py-2 text-[13.5px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              {copied ? "Copied! ✓" : "Copy"}
            </button>
          </div>
        </motion.div>

        {/* Tile 2: Toki Moki Interactive Mail Buddy */}
        <motion.button
          type="button"
          onClick={openTokiChat}
          onMouseEnter={() => setBuddyExcited(true)}
          onMouseLeave={() => setBuddyExcited(false)}
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
          className="flex min-h-[210px] flex-col items-center justify-between rounded-[24px] p-6 text-center text-white shadow-[0_24px_60px_-18px_rgba(236,72,153,0.55)]"
          style={{
            background: "linear-gradient(145deg, #8b5cf6 0%, #ec4899 100%)",
          }}
        >
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.2px]">
            02 · Email with Toki Moki
          </span>

          <motion.div
            animate={buddyExcited ? { y: [0, -7, 0] } : { y: [0, -3, 0] }}
            transition={{
              duration: buddyExcited ? 0.5 : 2.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="my-3 flex size-[76px] items-center justify-center rounded-full bg-white text-[#1e1033] shadow-[0_0_35px_rgba(255,255,255,0.45)]"
          >
            <div className="flex flex-col items-center gap-2">
              <motion.div
                className="flex items-center gap-2.5"
                style={{ x: smoothEyeX, y: smoothEyeY }}
              >
                <motion.span
                  className="h-4 w-2 rounded-full bg-[#1e1033]"
                  animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{
                    duration: 3.2,
                    times: [0, 0.45, 0.5, 0.55, 1],
                    repeat: Infinity,
                  }}
                />
                <motion.span
                  className="h-4 w-2 rounded-full bg-[#1e1033]"
                  animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{
                    duration: 3.2,
                    times: [0, 0.45, 0.5, 0.55, 1],
                    repeat: Infinity,
                  }}
                />
              </motion.div>
              <motion.span
                className="rounded-full bg-[#1e1033]"
                animate={
                  buddyExcited ? { height: 10, width: 18 } : { height: 4, width: 16 }
                }
                transition={{ duration: 0.18 }}
              />
            </div>
          </motion.div>

          <span className="rounded-full bg-white px-4 py-2 text-[13.5px] font-bold text-[#3b0764]">
            {buddyExcited ? "Open chat →" : "Email with Toki Moki"}
          </span>
        </motion.button>

        {/* Tile 3: Reveal-only Phone */}
        <motion.button
          type="button"
          onClick={() => {
            setPhoneRevealed((prev) => !prev);
            triggerBurst();
          }}
          whileHover={{ y: -6, rotate: 1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
          className="flex min-h-[210px] flex-col justify-between rounded-[24px] p-6 text-left text-[#1a0f00] shadow-[0_20px_50px_-18px_rgba(249,115,22,0.55)]"
          style={{
            background: "linear-gradient(140deg, #fb923c 0%, #facc15 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-black/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.2px]">
              03 · Phone
            </span>
            <span className="text-[20px]" aria-hidden="true">
              {phoneRevealed ? "✦" : "◎"}
            </span>
          </div>
          <div className="my-4">
            <h3 className="text-[26px] font-bold leading-tight tracking-[-0.02em]">
              {phoneRevealed ? "+91 7251005033" : "Reveal number"}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#1a0f00]/75">
              {phoneRevealed
                ? "Tap again to hide"
                : "Click to show — doesn’t dial directly."}
            </p>
          </div>
          <span className="w-fit rounded-full bg-[#1a0f00] px-4 py-2 text-[13.5px] font-bold text-white">
            {phoneRevealed ? "Hide" : "Phone"}
          </span>
        </motion.button>
      </div>

      {/* Playful bottom colorful ticker bar */}
      <div className="relative z-10 -mx-6 sm:-mx-10 lg:-mx-12 -mb-6 sm:-mb-10 lg:-mb-12 mt-2 overflow-hidden border-t border-white/15 bg-black/25 py-3 backdrop-blur-sm">
        <div className="contact-ticker-track flex w-max items-center gap-6 pr-6 text-[12px] font-bold uppercase tracking-[1.8px] text-white/85">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
            <span key={`${tag}-${i}`} className="inline-flex items-center gap-6">
              <span>{tag}</span>
              <span
                className="size-1.5 rounded-full"
                style={{
                  backgroundColor: ["#c084fc", "#38bdf8", "#4ade5a", "#fb923c", "#facc15", "#fb7185"][i % 6],
                }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* Toki Moki Email Pop-up */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-[24px] border border-white/20 bg-[#080810]/90 p-5 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/65">
                    Toki Moki · Direct Mail
                  </p>
                  <h3 className="text-[18px] font-bold text-white">
                    Send an email to Indrajeet
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close email pop-up"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 flex max-h-[260px] flex-col gap-2.5 overflow-y-auto pr-1">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-[20px] ${
                      m.from === "toki"
                        ? "self-start border border-white/15 bg-white/[0.08] text-white/95"
                        : "self-end bg-white text-[#18181b] font-medium"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              {step !== "done" && (
                <form onSubmit={handleChatSubmit} className="mt-4 flex gap-2">
                  <input
                    type={step === "email" ? "email" : "text"}
                    required
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      step === "name"
                        ? "Type your name..."
                        : step === "email"
                          ? "Type your email..."
                          : step === "subject"
                            ? "Type the subject..."
                            : step === "message"
                              ? "Write your email..."
                              : 'Type "send"...'
                    }
                    className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-[14px] font-bold transition-opacity hover:opacity-90 disabled:opacity-50 ${t.emailBtn}`}
                  >
                    {sending ? "..." : "Send"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
