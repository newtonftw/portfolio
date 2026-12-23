import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const EASE: [number, number, number, number] = [0.5, 0, 0.5, 1];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.55, ease: EASE },
};

const EXPERIENCE = [
  {
    company: "Guleasr",
    role: "UI/UX Designer Intern",
    dates: "Jan 2026 – Jun 2026",
    points: [
      "Redesigned responsive web experiences with a clearer visual hierarchy, WCAG-aligned accessibility and easier site navigation.",
      "Architected a scalable Figma design system that sped up design-to-development handoff across the team.",
      "Turned briefs into low- and high-fidelity wireframes, then interactive prototypes in Figma and Adobe XD for usability testing.",
    ],
  },
  {
    company: "Format (TheFormat.in)",
    role: "Founder",
    dates: "Jan 2024 – Aug 2025",
    points: [
      "Founded and ran Format (@theformattt), a college clothing brand, managing the business end-to-end from product to marketing and sales.",
      "Validated demand through on-campus sales and Instagram marketing, generating INR 20,000 in early sales.",
      "Learned first-hand what blocks online growth (customer acquisition, brand positioning), which now shapes how I design e-commerce flows for conversion.",
    ],
  },
];

const CERTIFICATIONS = [
  { title: "Meta Front-End Developer Specialization", issuer: "Meta (Coursera)" },
  { title: "React JS: The Complete Course", issuer: "Easy Shiksha" },
];

function Heading({ title }: { label?: string; title: string }) {
  return (
    <motion.div className="flex flex-col gap-[10px]" {...reveal}>
      <h2 className="font-bold leading-[1.15] lg:leading-[77px] text-[#f5f3ff] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
        {title}
      </h2>
    </motion.div>
  );
}

type ExperienceCard = {
  id: string;
  badge: string;
  badgeColor: string;
  statusLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  points: ReadonlyArray<string>;
  surfaceStyle: string;
  accentGlow: string;
  logo?: string;
  cta?: { label: string; href: string; download?: string };
};

const EXPERIENCE_CARDS: ReadonlyArray<ExperienceCard> = [
  {
    id: "guleasr",
    badge: "Internship",
    badgeColor: "#22d3ee",
    statusLabel: "Jan 2026 – Jun 2026",
    title: "Guleasr",
    subtitle: "UI/UX Designer Intern",
    summary:
      "Redesigned responsive web experiences with clearer hierarchy, WCAG accessibility, and a scalable Figma design system.",
    points: EXPERIENCE[0].points,
    surfaceStyle:
      "linear-gradient(160deg, #99f6e4 0%, #67e8f9 45%, #c4b5fd 100%)",
    accentGlow: "rgba(103, 232, 249, 0.35)",
  },
  {
    id: "format",
    badge: "Founder",
    badgeColor: "#ff6b1a",
    statusLabel: "Jan 2024 – Aug 2025",
    title: "Format",
    subtitle: "TheFormat.in · Clothing Brand",
    summary:
      "Founded and ran an independent streetwear label end-to-end — product, Instagram marketing, and INR 20,000 in early sales.",
    points: EXPERIENCE[1].points,
    surfaceStyle:
      "linear-gradient(160deg, #fed7aa 0%, #fdba74 48%, #d6b28e 100%)",
    accentGlow: "rgba(255, 107, 26, 0.32)",
    logo: "/assets/format-logo.png",
    cta: { label: "View Format case study →", href: "/format/" },
  },
  {
    id: "cv",
    badge: "Resume",
    badgeColor: "#7c3aed",
    statusLabel: "2020 – 2026",
    title: "Indrajeet Kumar",
    subtitle: "UI/UX Designer · Full CV",
    summary:
      "B.Des in Product & Industrial Design with Meta Front-End & React JS certifications. Grab the complete PDF resume.",
    points: [
      "Bachelor of Design, Product & Industrial Design — LPU (2023–2026)",
      "Diploma in Computer Science & Engineering (2020–2023)",
      "Meta Front-End Developer & React JS certified",
    ],
    surfaceStyle:
      "linear-gradient(160deg, #c7d2fe 0%, #a5b4fc 50%, #94a3b8 100%)",
    accentGlow: "rgba(165, 180, 252, 0.32)",
    cta: {
      label: "Download CV (PDF) ↓",
      href: "/Indrajeet-Kumar-CV.pdf",
      download: "Indrajeet-Kumar-CV.pdf",
    },
  },
];

function wrapOffset(index: number, active: number, total: number) {
  let diff = (index - active) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const ARC_TICKS = Array.from({ length: 49 }, (_, i) => i);

export function ExperienceSection() {
  const [active, setActive] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const dragStartX = useRef<number | null>(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.35 });

  const total = EXPERIENCE_CARDS.length;

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + total) % total);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setIsDragging(false);
    if (dx < -48) step(1);
    else if (dx > 48) step(-1);
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    setIsDragging(false);
  };

  return (
    <section
      id="experience"
      className="flex flex-col gap-10 lg:gap-14"
      data-name="Work experience"
    >
      <div className="bg-[#e2dbee]/30 h-px w-full" />

      {/* Centered Orbix-style intro header */}
      <motion.div
        {...reveal}
        className="mx-auto flex max-w-[700px] flex-col items-center gap-5 text-center"
      >
        <h2 className="font-bold leading-[1.06] text-[#f5f3ff] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3px]">
          Work experience
        </h2>
        <p className="max-w-[540px] text-[16px] sm:text-[18px] leading-[1.6] text-[#b8b0cc]">
          From UI/UX design systems and accessible web products to building an
          independent clothing brand — drag the deck to explore each role.
        </p>
      </motion.div>

      {/* Curved draggable arc stage */}
      <div
        ref={stageRef}
        onPointerEnter={() => setIsHovering(true)}
        onPointerLeave={() => {
          setIsHovering(false);
          handlePointerCancel();
        }}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={`relative left-1/2 -translate-x-1/2 flex h-[540px] sm:h-[730px] w-screen select-none items-start pt-5 sm:pt-8 pb-8 sm:pb-12 justify-center overflow-x-clip overflow-y-visible touch-pan-y md:cursor-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Subtle radial tick-mark arc matching orbix.studio */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 520"
          preserveAspectRatio="xMidYMax slice"
          className="pointer-events-none absolute inset-x-0 bottom-[-40px] h-[520px] w-full opacity-55"
        >
          {ARC_TICKS.map((idx) => {
            const t = idx / (ARC_TICKS.length - 1);
            const angleDeg = -146 + t * 112;
            const rad = (angleDeg * Math.PI) / 180;
            const cx = 800;
            const cy = 1040;
            const r1 = 760;
            const r2 = 776;
            const x1 = cx + Math.cos(rad) * r1;
            const y1 = cy + Math.sin(rad) * r1;
            const x2 = cx + Math.cos(rad) * r2;
            const y2 = cy + Math.sin(rad) * r2;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(245,243,255,0.28)"
                strokeWidth={2}
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {/* Arc cards */}
        <div className="relative h-[445px] sm:h-[560px] w-[82vw] max-w-[310px] sm:w-full sm:max-w-[440px]">
          {EXPERIENCE_CARDS.map((card, i) => {
            const offset = wrapOffset(i, active, total);
            const isActive = offset === 0;
            const translateX = offset * (isMobile ? 265 : 400);
            const translateY = Math.abs(offset) * (isMobile ? 48 : 76);
            const rotate = offset * 12;
            const scale = isActive ? 1 : 0.9;

            return (
              <motion.article
                key={card.id}
                onClick={() => {
                  if (!isActive && !isDragging) setActive(i);
                }}
                animate={{
                  x: translateX,
                  y: translateY,
                  rotate,
                  scale,
                  opacity: isActive ? 1 : 0.62,
                }}
                transition={{
                  type: "spring",
                  stiffness: 230,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  background: card.surfaceStyle,
                  boxShadow: isActive
                    ? `0 28px 80px -20px ${card.accentGlow}, 0 18px 40px -16px rgba(0,0,0,0.45)`
                    : "0 16px 40px -20px rgba(0,0,0,0.4)",
                  zIndex: isActive ? 20 : 10,
                }}
                className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] sm:rounded-[28px] p-4 sm:p-7 text-[#111111] ${
                  isActive ? "" : "cursor-pointer md:cursor-none hover:opacity-85"
                }`}
              >
                {/* Top pill badge pair like Orbix ("Live Now" style) */}
                <div className="flex flex-col items-center gap-2 sm:gap-3 text-center">
                  <div className="inline-flex items-center overflow-hidden rounded-full shadow-sm">
                    <span
                      className="inline-flex h-6 sm:h-8 items-center px-2.5 sm:px-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.8px] text-white"
                      style={{ backgroundColor: card.badgeColor }}
                    >
                      {card.badge}
                    </span>
                    <span className="inline-flex h-6 sm:h-8 items-center bg-white/95 px-2.5 sm:px-3.5 text-[10.5px] sm:text-[12px] font-semibold text-[#111111]">
                      {card.statusLabel}
                    </span>
                  </div>

                  {/* Title / Logo */}
                  <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                    {card.logo ? (
                      <img
                        src={card.logo}
                        alt={card.title}
                        className="my-0.5 h-[20px] sm:h-[26px] w-auto select-none invert mix-blend-multiply"
                      />
                    ) : (
                      <h3 className="text-[24px] sm:text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0d0d12]">
                        {card.title}
                      </h3>
                    )}
                    <p className="text-[11.5px] sm:text-[13px] font-semibold text-[#111111]/70">
                      {card.subtitle}
                    </p>
                  </div>

                  <p className="max-w-[360px] text-[12px] sm:text-[13.5px] leading-[1.4] sm:leading-[1.45] text-[#111111]/85">
                    {card.summary}
                  </p>
                </div>

                {/* Inner framed highlights sheet mimicking the phone/card preview */}
                <div className="mt-3 sm:mt-4 flex flex-col gap-2 sm:gap-2.5 rounded-[16px] sm:rounded-[20px] border border-black/10 bg-white/90 p-3 sm:p-5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.22)] backdrop-blur-sm">
                  <ul className="flex flex-col gap-1.5 sm:gap-2 text-[11px] sm:text-[13px] leading-[1.35] sm:leading-[1.4] text-[#1f2937]">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[6px] size-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: card.badgeColor }}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {card.cta && (
                    <a
                      href={card.cta.href}
                      download={card.cta.download}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-[12px] font-bold text-white transition-transform hover:scale-[1.03]"
                    >
                      {card.cta.label}
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Floating • DRAG • cursor inside the work experience stage */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none hidden md:flex items-center gap-3 absolute left-0 top-0 z-30 -translate-x-1/2 -translate-y-1/2"
          style={{ x: smoothX, y: smoothY }}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isDragging ? 0.9 : 1,
          }}
          transition={{ duration: 0.16 }}
        >
          <span className="size-2 rounded-full bg-[#f5f3ff]" />
          <span className="flex size-[84px] items-center justify-center rounded-full bg-[#f5f3ff] text-[12px] font-bold uppercase tracking-[1.6px] text-[#0b0814] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
            {isDragging ? "Move" : "Drag"}
          </span>
          <span className="size-2 rounded-full bg-[#f5f3ff]" />
        </motion.div>
      </div>
    </section>
  );
}

type EducationCard = {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  chips: ReadonlyArray<string>;
  background: string;
  accent: string;
  motif: "design" | "code" | "cert" | "ai";
};

const EDUCATION_CARDS: ReadonlyArray<EducationCard> = [
  {
    id: "bdes",
    title: "Bachelor of Design",
    subtitle: "Product & Industrial Design",
    detail: "Lovely Professional University",
    chips: [
      "Aug 2023 – May 2026",
      "Lateral Entry",
      "LPU",
      "Product & Industrial",
    ],
    background:
      "radial-gradient(circle at 75% 42%, rgba(99, 102, 241, 0.42) 0%, rgba(17, 17, 24, 0.96) 62%), linear-gradient(160deg, #16161d 0%, #09090d 100%)",
    accent: "#a78bfa",
    motif: "design",
  },
  {
    id: "diploma",
    title: "Diploma in CSE",
    subtitle: "Computer Science & Engineering",
    detail: "Maharaja Agrasen Himalayan Garhwal University",
    chips: ["2020 – 2023", "Computer Science", "Engineering", "MAHGU"],
    background:
      "radial-gradient(circle at 28% 58%, rgba(56, 189, 248, 0.36) 0%, rgba(15, 23, 42, 0.94) 58%), linear-gradient(155deg, #1f1a24 0%, #0c1018 100%)",
    accent: "#7dd3fc",
    motif: "code",
  },
  {
    id: "certs",
    title: "Certifications",
    subtitle: "Meta Front-End & React JS",
    detail: "Meta (Coursera) · Easy Shiksha",
    chips: ["Meta (Coursera)", "Front-End Dev", "React JS", "Easy Shiksha"],
    background:
      "radial-gradient(circle at 80% 35%, rgba(251, 146, 60, 0.65) 0%, rgba(234, 88, 12, 0.85) 38%, rgba(124, 45, 18, 0.96) 100%)",
    accent: "#fed7aa",
    motif: "cert",
  },
  {
    id: "interests",
    title: "Other interests",
    subtitle: "Web development & AI building",
    detail: "This portfolio · Toki Moki",
    chips: ["Web development", "This portfolio", "AI building", "Toki Moki"],
    background:
      "radial-gradient(circle at 50% 48%, rgba(192, 132, 252, 0.5) 0%, rgba(88, 28, 135, 0.72) 45%, rgba(19, 12, 30, 0.98) 100%)",
    accent: "#e9d5ff",
    motif: "ai",
  },
];

function CardMotif({ motif, accent }: { motif: EducationCard["motif"]; accent: string }) {
  if (motif === "design") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-[31%] bottom-[34%] sm:inset-x-6 sm:top-[26%] sm:bottom-[26%] flex items-center justify-center"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-white/15 bg-black/55 p-3.5 sm:p-5 shadow-2xl md:bg-black/45 md:backdrop-blur-sm">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center gap-1.5">
              <span className="size-2 sm:size-2.5 rounded-full bg-white/30" />
              <span className="size-2 sm:size-2.5 rounded-full bg-white/20" />
              <span className="size-2 sm:size-2.5 rounded-full bg-white/15" />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              <div className="col-span-2 h-11 sm:h-16 rounded-xl border border-white/15 bg-white/10" />
              <div
                className="h-11 sm:h-16 rounded-xl opacity-80"
                style={{ backgroundColor: accent }}
              />
              <div className="h-8 sm:h-10 rounded-xl border border-white/10 bg-white/5" />
              <div className="col-span-2 h-8 sm:h-10 rounded-xl border border-white/15 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (motif === "code") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-[28%] bottom-[26%] flex items-center justify-center"
      >
        <div className="w-full rounded-[20px] border border-white/15 bg-[#090d16]/90 p-5 font-mono text-[12px] leading-[1.7] text-sky-100/80 shadow-2xl md:bg-[#090d16]/85 md:backdrop-blur-sm">
          <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[1.4px] text-white/40">
            <span>diploma.cse</span>
            <span style={{ color: accent }}>2020–2023</span>
          </div>
          <p><span className="text-sky-400">const</span> focus = [</p>
          <p className="pl-4 text-emerald-300">&quot;Algorithms&quot;,</p>
          <p className="pl-4 text-emerald-300">&quot;Web Engineering&quot;,</p>
          <p className="pl-4 text-emerald-300">&quot;Systems Design&quot;</p>
          <p>];</p>
        </div>
      </div>
    );
  }

  if (motif === "cert") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-[25%] bottom-[25%] flex items-center justify-center"
      >
        <div className="w-full -rotate-3 rounded-[22px] border border-white/25 bg-[#120d0a]/90 p-5 text-white shadow-[0_20px_40px_rgba(0,0,0,0.4)] md:bg-[#120d0a]/85 md:shadow-[0_24px_50px_rgba(0,0,0,0.4)] md:backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-orange-200">
              Verified Credentials
            </span>
            <span className="size-2.5 rounded-full bg-orange-400" />
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="flex flex-col gap-0.5">
                <span className="text-[13.5px] font-bold leading-snug text-white">
                  {c.title}
                </span>
                <span className="text-[11.5px] text-orange-100/75">{c.issuer}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="relative flex size-[150px] items-center justify-center rounded-full border border-white/20 bg-white/12 shadow-[0_0_50px_rgba(192,132,252,0.4)] md:bg-white/10 md:shadow-[0_0_80px_rgba(192,132,252,0.5)] md:backdrop-blur-md">
        <div className="flex size-[96px] items-center justify-center rounded-full bg-white text-[#140b24] shadow-[0_0_40px_rgba(255,255,255,0.45)]">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-5 w-2.5 rounded-full bg-[#140b24]" />
              <span className="h-5 w-2.5 rounded-full bg-[#140b24]" />
            </div>
            <span className="h-1.5 w-5 rounded-full bg-[#140b24]" />
          </div>
        </div>
      </div>
    </div>
  );
}

const MARQUEE_EDUCATION_CARDS = [...EDUCATION_CARDS, ...EDUCATION_CARDS];

export function EducationSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const gestureRef = useRef<{ active: boolean; lastX: number; axis: "none" | "x" | "y"; startX: number; startY: number }>({
    active: false,
    lastX: 0,
    axis: "none",
    startX: 0,
    startY: 0,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const half = track.scrollWidth / 2;
      if (half > 0) {
        if (!gestureRef.current.active || gestureRef.current.axis !== "x") {
          offsetRef.current -= speedPxPerSec * dt;
        }
        // Seamless wrap within (-half, 0]
        offsetRef.current = ((offsetRef.current % half) - half) % half;
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    gestureRef.current = {
      active: true,
      lastX: t.clientX,
      axis: "none",
      startX: t.clientX,
      startY: t.clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    const t = e.touches[0];
    if (!g.active || !t) return;
    if (g.axis === "none") {
      const dx = Math.abs(t.clientX - g.startX);
      const dy = Math.abs(t.clientY - g.startY);
      if (dx > 6 || dy > 6) g.axis = dx >= dy ? "x" : "y";
    }
    if (g.axis === "x") {
      offsetRef.current += t.clientX - g.lastX;
      g.lastX = t.clientX;
    }
  };

  const handleTouchEnd = () => {
    gestureRef.current.active = false;
    gestureRef.current.axis = "none";
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      offsetRef.current -= e.deltaX;
    }
  };

  return (
    <section
      id="education"
      className="flex flex-col gap-8 lg:gap-12"
      data-name="Education"
    >
      <div className="bg-[#e2dbee]/30 h-px w-full" />
      <Heading label="04 / EDUCATION" title="Education" />

      {/* Edge-to-edge GPU-composited continuous gliding + touch-swipe / trackpad-scrollable strip */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onWheel={handleWheel}
        className="relative left-1/2 -translate-x-1/2 w-screen overflow-hidden pt-6 pb-10 select-none touch-pan-y"
      >
        <div
          ref={trackRef}
          className="flex w-max gap-5 pr-5 will-change-transform [backface-visibility:hidden]"
        >
          {MARQUEE_EDUCATION_CARDS.map((card, i) => (
            <article
              key={`${card.id}-${i}`}
              style={{ background: card.background }}
              className="group relative flex h-[460px] sm:h-[520px] w-[80vw] sm:w-[370px] lg:w-[400px] shrink-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/12 p-6 sm:p-7 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.015] hover:border-white/30"
            >
              {/* Soft top & bottom dark scrim for crisp readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
              />

              <CardMotif motif={card.motif} accent={card.accent} />

              {/* Top heading */}
              <div className="relative z-10 flex flex-col gap-1.5">
                <h3 className="text-[26px] sm:text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                  {card.title}
                </h3>
                <p className="text-[14px] font-medium text-white/78">
                  {card.subtitle}
                </p>
                <p className="text-[12.5px] text-white/55">{card.detail}</p>
              </div>

              {/* Bottom frosted pill chips matching FocoTik */}
              <div className="relative z-10 flex flex-wrap gap-2">
                {card.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/22 bg-black/45 px-3.5 py-1.5 text-[12px] font-medium text-white/95 md:bg-black/35 md:backdrop-blur-md"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
