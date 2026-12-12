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
      "Designed responsive web experiences elevating visual hierarchy, WCAG accessibility standards, and site usability.",
      "Architected scalable design systems in Figma, accelerating cross-functional design-to-development handoffs.",
      "Created low-to-high fidelity wireframes and interactive prototypes in Figma and Adobe XD for usability testing.",
    ],
  },
  {
    company: "HawksCode Softwares Pvt. Ltd.",
    role: "React JS Intern",
    dates: "Jun 2024 – Jul 2024",
    points: [
      "Engineered responsive, accessible front-end interfaces using React.js, Tailwind CSS, and Material-UI components.",
      "Implemented client-side state management using Redux and React Context to streamline complex web application flows.",
      "Collaborated closely with product managers and designers to translate high-fidelity wireframes into clean code.",
    ],
  },
];

const EDUCATION = [
  {
    title: "Bachelor of Design — Product & Industrial Design",
    place: "Lovely Professional University, India",
    dates: "Aug 2023 – Present",
    note: "Lateral Entry · CGPA 7.02",
  },
  {
    title: "Diploma in Computer Science & Engineering",
    place: "Maharaja Agrasen Himalayan Garhwal University",
    dates: "Apr 2020 – Mar 2023",
  },
  {
    title: "Matriculation (10th)",
    place: "Lord Krishna Public School, Saharanpur, UP",
    dates: "2019 – 2020",
  },
];

const CERTIFICATIONS = [
  { title: "Google UX Design Professional Certificate", issuer: "Google (Coursera)" },
  { title: "Meta Front-End Developer Specialization", issuer: "Meta (Coursera)" },
  { title: "Google Project Management Certificate", issuer: "Google (Coursera)" },
  { title: "React JS — The Complete Course", issuer: "Easy Shiksha" },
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
    </section>
  );
}
