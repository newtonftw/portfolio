import { useRef, useState } from "react";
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

const EDUCATION = [
  {
    title: "Bachelor of Design, Product & Industrial Design",
    place: "Lovely Professional University",
    dates: "Aug 2023 – May 2026",
    note: "Lateral Entry",
  },
  {
    title: "Diploma in Computer Science & Engineering",
    place: "Maharaja Agrasen Himalayan Garhwal University",
    dates: "2020 – 2023",
  },
];

const CERTIFICATIONS = [
  { title: "Meta Front-End Developer Specialization", issuer: "Meta (Coursera)" },
  { title: "React JS: The Complete Course", issuer: "Easy Shiksha" },
];

const OTHER_INTERESTS = [
  { title: "Web development", detail: "This portfolio" },
  { title: "AI building", detail: "Toki Moki" },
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
  const stageRef = useRef<HTMLDivElement>(null);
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
        <a
          href="/Indrajeet-Kumar-CV.pdf"
          download="Indrajeet-Kumar-CV.pdf"
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#5c32a6] px-[22px] py-[12px] text-[14.5px] font-bold text-white transition-colors hover:bg-[#3f2275]"
        >
          Download CV (PDF) ↓
        </a>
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
        className={`relative mx-auto flex h-[620px] sm:h-[660px] w-full max-w-[1280px] select-none items-start pt-6 sm:pt-8 justify-center overflow-hidden rounded-[28px] touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Subtle radial tick-mark arc matching orbix.studio */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 520"
          className="pointer-events-none absolute inset-x-0 bottom-[-40px] h-[520px] w-full opacity-55"
        >
          {ARC_TICKS.map((idx) => {
            const t = idx / (ARC_TICKS.length - 1);
            const angleDeg = -142 + t * 104;
            const rad = (angleDeg * Math.PI) / 180;
            const cx = 600;
            const cy = 980;
            const r1 = 685;
            const r2 = 701;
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
        <div className="relative h-[540px] sm:h-[560px] w-full max-w-[440px]">
          {EXPERIENCE_CARDS.map((card, i) => {
            const offset = wrapOffset(i, active, total);
            const isActive = offset === 0;
            const translateX = offset * 400;
            const translateY = Math.abs(offset) * 76;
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
                className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 text-[#111111] ${
                  isActive ? "" : "cursor-pointer hover:opacity-85"
                }`}
              >
                {/* Top pill badge pair like Orbix ("Live Now" style) */}
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="inline-flex items-center overflow-hidden rounded-full shadow-sm">
                    <span
                      className="inline-flex h-8 items-center px-3 text-[11px] font-bold uppercase tracking-[0.8px] text-white"
                      style={{ backgroundColor: card.badgeColor }}
                    >
                      {card.badge}
                    </span>
                    <span className="inline-flex h-8 items-center bg-white/95 px-3.5 text-[12px] font-semibold text-[#111111]">
                      {card.statusLabel}
                    </span>
                  </div>

                  {/* Title / Logo */}
                  <div className="flex flex-col items-center gap-1">
                    {card.logo ? (
                      <img
                        src={card.logo}
                        alt={card.title}
                        className="my-0.5 h-[26px] w-auto select-none invert mix-blend-multiply"
                      />
                    ) : (
                      <h3 className="text-[30px] sm:text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0d0d12]">
                        {card.title}
                      </h3>
                    )}
                    <p className="text-[13px] font-semibold text-[#111111]/70">
                      {card.subtitle}
                    </p>
                  </div>

                  <p className="max-w-[360px] text-[13.5px] leading-[1.45] text-[#111111]/85">
                    {card.summary}
                  </p>
                </div>

                {/* Inner framed highlights sheet mimicking the phone/card preview */}
                <div className="mt-4 flex flex-col gap-2.5 rounded-[20px] border border-black/10 bg-white/90 p-4 sm:p-5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.22)] backdrop-blur-sm">
                  <ul className="flex flex-col gap-2 text-[12.5px] sm:text-[13px] leading-[1.4] text-[#1f2937]">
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

        {/* Floating • DRAG • indicator following cursor on hover */}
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

        {/* Resting • DRAG • hint on the right side when cursor isn't inside */}
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden md:flex items-center gap-3 absolute right-6 lg:right-12 top-[38%] z-30 transition-opacity duration-200 ${
            isHovering ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="size-2 rounded-full bg-[#f5f3ff]" />
          <span className="flex size-[84px] items-center justify-center rounded-full bg-[#f5f3ff] text-[12px] font-bold uppercase tracking-[1.6px] text-[#0b0814] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
            Drag
          </span>
          <span className="size-2 rounded-full bg-[#f5f3ff]" />
        </div>
      </div>

      {/* Controls & dots */}
      <div className="flex items-center justify-center gap-4 -mt-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous experience"
          className="flex size-9 items-center justify-center rounded-full border border-[#3a2f56] text-[#f5f3ff] transition-colors hover:border-[#c084fc] hover:text-[#c084fc]"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {EXPERIENCE_CARDS.map((card, i) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${card.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i ? "w-7 bg-[#c084fc]" : "w-2 bg-[#4a3e68] hover:bg-[#7e6da8]"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next experience"
          className="flex size-9 items-center justify-center rounded-full border border-[#3a2f56] text-[#f5f3ff] transition-colors hover:border-[#c084fc] hover:text-[#c084fc]"
        >
          →
        </button>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="flex flex-col gap-8 lg:gap-[56px]" data-name="Education">
      <div className="bg-[#e2dbee] h-px w-full" />
      <Heading label="04 / EDUCATION" title="Education" />
      <div className="flex flex-col">
        {EDUCATION.map((ed, i) => (
          <motion.article
            key={ed.title}
            {...reveal}
            className={`grid grid-cols-1 gap-3 py-8 md:grid-cols-[260px_1fr] md:gap-10 lg:py-10 ${
              i > 0 ? "border-t border-[#2a223d]" : ""
            }`}
          >
            <p className="font-medium text-[#b8b0cc] text-[16px] leading-[24px] md:pt-1">
              {ed.dates}
            </p>
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-[#f5f3ff] text-[22px] sm:text-[26px] leading-[1.25] tracking-[-0.8px]">
                {ed.title}
              </h3>
              <p className="text-[#b8b0cc] text-[16px] sm:text-[18px] leading-[26px]">{ed.place}</p>
              {"note" in ed && ed.note && (
                <p className="font-medium text-[#c084fc] text-[15px] leading-[22px]">{ed.note}</p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div {...reveal} className="flex flex-col gap-5">
        <p className="font-bold leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
          CERTIFICATIONS
        </p>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {CERTIFICATIONS.map((c) => (
            <li key={c.title} className="flex flex-col gap-0.5">
              <span className="font-bold text-[#f5f3ff] text-[18px] leading-[26px] tracking-[-0.3px]">
                {c.title}
              </span>
              <span className="text-[#b8b0cc] text-[16px] leading-[24px]">{c.issuer}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div {...reveal} className="flex flex-col gap-5">
        <p className="font-bold leading-[18px] text-[#c084fc] text-[13px] tracking-[1.65px]">
          OTHER INTERESTS
        </p>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {OTHER_INTERESTS.map((interest) => (
            <li key={interest.title} className="flex flex-col gap-0.5">
              <span className="font-bold text-[#f5f3ff] text-[18px] leading-[26px] tracking-[-0.3px]">
                {interest.title}
              </span>
              <span className="text-[#b8b0cc] text-[16px] leading-[24px]">{interest.detail}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
