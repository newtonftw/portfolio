import { motion } from "motion/react";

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

function Heading({ label, title }: { label: string; title: string }) {
  return (
    <motion.div className="flex flex-col gap-[10px]" {...reveal}>
      <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
        {label}
      </p>
      <h2 className="font-bold leading-[1.15] lg:leading-[77px] text-[#20182d] text-4xl sm:text-5xl lg:text-[64px] tracking-[-2px] lg:tracking-[-3.2px]">
        {title}
      </h2>
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex flex-col gap-8 lg:gap-[56px]"
      data-name="Work experience"
    >
      <div className="bg-[#e2dbee] h-px w-full" />
      <Heading label="03 / EXPERIENCE" title="Work experience" />
      <motion.a
        {...reveal}
        href="/Indrajeet-Kumar-CV.pdf"
        download="Indrajeet-Kumar-CV.pdf"
        className="-mt-2 inline-flex w-fit items-center gap-2 rounded-[100px] bg-[#5c32a6] px-[22px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#3f2275] lg:-mt-6"
      >
        Download CV (PDF) ↓
      </motion.a>
      <div className="flex flex-col">
        {EXPERIENCE.map((job, i) => (
          <motion.article
            key={job.company}
            {...reveal}
            className={`grid grid-cols-1 gap-3 py-8 md:grid-cols-[260px_1fr] md:gap-10 lg:py-10 ${
              i > 0 ? "border-t border-[#e2dbee]" : ""
            }`}
          >
            <p className="font-medium text-[#534b60] text-[16px] leading-[24px] md:pt-1">
              {job.dates}
            </p>
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[#20182d] text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.9px]">
                {job.role}
                <span className="text-[#5c32a6]"> · {job.company}</span>
              </h3>
              <ul className="flex flex-col gap-2 text-[#534b60] text-[16px] sm:text-[18px] leading-[26px]">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[11px] size-[6px] shrink-0 rounded-full bg-[#5c32a6]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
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
              i > 0 ? "border-t border-[#e2dbee]" : ""
            }`}
          >
            <p className="font-medium text-[#534b60] text-[16px] leading-[24px] md:pt-1">
              {ed.dates}
            </p>
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-[#20182d] text-[22px] sm:text-[26px] leading-[1.25] tracking-[-0.8px]">
                {ed.title}
              </h3>
              <p className="text-[#534b60] text-[16px] sm:text-[18px] leading-[26px]">{ed.place}</p>
              {"note" in ed && ed.note && (
                <p className="font-medium text-[#5c32a6] text-[15px] leading-[22px]">{ed.note}</p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div {...reveal} className="flex flex-col gap-5">
        <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
          CERTIFICATIONS
        </p>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {CERTIFICATIONS.map((c) => (
            <li key={c.title} className="flex flex-col gap-0.5">
              <span className="font-bold text-[#20182d] text-[18px] leading-[26px] tracking-[-0.3px]">
                {c.title}
              </span>
              <span className="text-[#534b60] text-[16px] leading-[24px]">{c.issuer}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div {...reveal} className="flex flex-col gap-5">
        <p className="font-bold leading-[18px] text-[#5c32a6] text-[13px] tracking-[1.65px]">
          OTHER INTERESTS
        </p>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {OTHER_INTERESTS.map((interest) => (
            <li key={interest.title} className="flex flex-col gap-0.5">
              <span className="font-bold text-[#20182d] text-[18px] leading-[26px] tracking-[-0.3px]">
                {interest.title}
              </span>
              <span className="text-[#534b60] text-[16px] leading-[24px]">{interest.detail}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
