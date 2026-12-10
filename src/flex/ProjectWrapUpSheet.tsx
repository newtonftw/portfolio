/** Crisp vector Flex app icon mark. */
function FlexMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill="#000000" />
      <g transform="rotate(45 32 32)">
        <rect x="13" y="25" width="13" height="14" fill="#FFFFFF" />
        <rect x="26" y="25" width="12" height="14" fill="#000000" />
        <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
        <rect x="38" y="25" width="13" height="14" fill="#CCCCCC" />
      </g>
    </svg>
  );
}

const DELIVERABLES = [
  {
    num: "01",
    tag: "ONBOARDING",
    title: "Guided setup",
    body: "A six-step flow recommends templates based on each team’s role and goals.",
  },
  {
    num: "02",
    tag: "WORKFLOW BUILDER",
    title: "No-code workflow creation",
    body: "A visual builder connects triggers, AI steps, and actions without writing code.",
  },
  {
    num: "03",
    tag: "MONITORING",
    title: "Visibility into runs and costs",
    body: "The dashboard brings execution status, failures, and AI usage together.",
  },
] as const;

/** Resolution-independent FLEX Project Wrap-Up sheet for mobile viewports. */
export default function ProjectWrapUpSheet() {
  return (
    <div className="bg-[#f7f7f7] p-5 text-[#282828] sm:p-6">
      {/* Masthead */}
      <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-4">
        <div className="flex items-center gap-2.5">
          <FlexMark size={28} />
          <span
            className="text-[14px] font-extrabold tracking-[0.24em] text-[#000000]"
            style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
          >
            FLEX
          </span>
        </div>
      </div>

      {/* The Takeaway */}
      <div className="mt-6">
        <div className="flex items-center gap-2.5">
          <span className="h-[3px] w-6 rounded-[2px] bg-[#338cff]" aria-hidden="true" />
          <span className="text-[12px] font-bold tracking-[1.5px] text-[#282828]">
            THE TAKEAWAY
          </span>
        </div>

        <h2 className="mt-3 bg-gradient-to-r from-black to-[#666666] bg-clip-text text-[34px] font-bold leading-[1.08] tracking-[-1.6px] text-transparent sm:text-[44px]">
          Build workflows.
          <br />
          See what they cost.
        </h2>

        <p className="mt-3 text-[15px] leading-[24px] tracking-[-0.2px] text-[#6a6a6a]">
          FLEX brings no-code automation, run monitoring, and AI spend into one
          workspace. Teams can see what ran, what failed, and what it cost.
        </p>
      </div>

      {/* What the design delivers */}
      <div className="mt-7">
        <h3 className="text-[20px] font-semibold tracking-[-0.6px] text-[#282828]">
          What the design delivers
        </h3>

        <div className="mt-3 flex flex-col gap-3">
          {DELIVERABLES.map((item) => (
            <div
              key={item.num}
              className="rounded-[14px] border border-[#e5e5e5] bg-white p-4"
            >
              <div className="flex items-center gap-2 text-[11px] leading-[16px]">
                <span className="font-bold tracking-[0.56px] text-[#145aaf]">
                  {item.num}
                </span>
                <span className="font-semibold tracking-[1.12px] text-[#6a6a6a]">
                  {item.tag}
                </span>
              </div>
              <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.4px] text-[#282828]">
                {item.title}
              </p>
              <p className="mt-1 text-[13px] leading-[20px] text-[#6a6a6a]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing note */}
      <div className="mt-6 flex items-center justify-between border-t border-[#e5e5e5] pt-4">
        <span className="text-[14px] font-semibold tracking-[-0.4px] text-[#282828]">
          Thanks for reading.
        </span>
        <span className="text-[11px] font-bold tracking-[1.12px] text-[#6a6a6a]">
          END OF CASE STUDY
        </span>
      </div>
    </div>
  );
}
