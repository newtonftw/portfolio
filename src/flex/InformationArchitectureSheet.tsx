/** Crisp vector Flex app icon mark. */
function FlexMark({ size = 24 }: { size?: number }) {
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

const IA_GROUPS = [
  {
    title: "Dashboard",
    items: [
      {
        name: "Overview",
        detail: "KPIs, top models, token usage, recent executions",
      },
      {
        name: "Analytics",
        detail: "AI Cost (summary, cost by model, token usage by workflow, daily breakdown)",
      },
    ],
  },
  {
    title: "Automation",
    items: [
      {
        name: "Workflows",
        detail: "grid or list, filter by Active / Paused / Draft",
      },
      {
        name: "Executions",
        detail: "filter by All / Success / Running / Failed / Pending",
      },
      {
        name: "Schedules",
        detail: "weekly calendar and Active Schedules list",
      },
      {
        name: "Templates",
        detail:
          "category filters: Sales, Marketing, Finance, Communication, Productivity, E-commerce",
      },
    ],
  },
  {
    title: "Others",
    items: [
      { name: "Integrations" },
      { name: "Emails" },
      { name: "Agents" },
      { name: "Reports" },
      { name: "Settings" },
    ],
  },
] as const;

const IA_DECISIONS = [
  {
    title: "1. Monitoring is separated from building",
    bg: "#FFF3E8",
    border: "#FFC596",
    decision:
      "The sidebar splits into Dashboard (Overview, Analytics) for reading data and Automation (Workflows, Executions, Schedules, Templates) for building and running work. Setup and admin tools sit in a third group, Others.",
    why: "People who check on automations have a different goal from people who build them. Keeping read-only data apart from editing screens means a user scanning performance won't change a workflow by accident, and a user building a workflow isn't distracted by charts.",
    result:
      "Each screen has one clear purpose, and the sidebar order follows the user's routine: check health, then act, then configure.",
  },
  {
    title: '2. "Create workflow" is always in the top bar',
    bg: "#FDECEC",
    border: "#F6A8A8",
    decision:
      "The dark + Create workflow button stays in the top-right corner on every screen, including Overview, Analytics, Executions, Schedules and Templates.",
    why: "Creating workflows is the main action in the product. If it lived only on the Workflows page, users would have to navigate there first. Placing it in the global bar puts it one click away from any context, such as right after spotting a gap in the Analytics page or browsing Templates.",
    result:
      "A consistent entry point that users learn once, and it is the only solid black button, so it stands out as the primary action.",
  },
  {
    title: "3. The date range is global",
    bg: "#E3FAEE",
    border: "#8CE3B4",
    decision:
      "One date-range picker (Oct 24 - Nov 24, 2026) sits in the top bar and applies across the analytics and monitoring screens.",
    why: "Users compare numbers across pages, such as success rate on Overview and spend on AI Cost. A single shared range keeps those numbers on the same time window, so figures match everywhere and users don't have to reset the period on each page.",
    result:
      "Less repeated effort, fewer mismatched numbers, and a predictable control in a fixed position.",
  },
] as const;

const PERSONA_POINTS = [
  ["Profile", "Runs a small company (2-10 people) and wears many hats."],
  [
    "Goals",
    "Automate lead generation, support and invoicing without hiring a developer.",
  ],
  [
    "Pain points",
    "No time, doesn't code, worried about AI costs getting out of control.",
  ],
  ["Needs", "Fast setup, templates, a clear cost forecast."],
  ["Quote", '"I just want it to work and tell me what it costs."'],
] as const;

/** Resolution-independent Information Architecture sheet for mobile viewports. */
export default function InformationArchitectureSheet() {
  return (
    <div className="bg-[#f0f0f0] p-4 text-[#111111] sm:p-6">
      <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#111111]">
        Information <span className="text-[#6b6870]">architecture</span>
      </h2>

      {/* Global Top Bar Card */}
      <div className="mt-4 rounded-[18px] border-2 border-[#eaeaea] bg-white p-3">
        <div className="flex items-center justify-center gap-2 py-1">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#111111]"
          >
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M3 12h18M12 2.5c2.8 2.6 4.2 5.8 4.2 9.5s-1.4 6.9-4.2 9.5M12 2.5C9.2 5.1 7.8 8.3 7.8 12s1.4 6.9 4.2 9.5"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          <span className="text-[22px] font-semibold tracking-[-0.03em] text-black">
            Global:
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border-b-2 border-[#eaeaea] bg-[#f7f7f7] p-2.5">
          <div className="flex min-w-[120px] flex-1 items-center gap-1.5 rounded-[8px] border border-[#eaeaea] bg-white px-2.5 py-1.5 text-[12px] text-[#747474]">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <span>Search</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="rounded-[8px] border border-[#e4e4e4] bg-white px-2 py-1.5 text-[11px] font-medium text-[#6a6a6a]">
              Oct 24 - Nov 24, 2026
            </span>
            <span className="rounded-[8px] border border-[#b7b7b7] bg-[#282828] px-2.5 py-1.5 text-[11px] font-semibold text-white">
              + Create workflow
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Hierarchy Tree */}
      <div
        className="mt-4 rounded-[18px] border border-[#e5e7eb] p-4"
        style={{
          backgroundColor: "#f6f6f8",
          backgroundImage: "radial-gradient(#d5d5dc 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="inline-flex items-center gap-2.5 rounded-[12px] border border-[#e5e7eb] bg-white px-3.5 py-2 shadow-sm">
          <FlexMark size={24} />
          <span
            className="text-[12px] font-extrabold tracking-[0.22em] text-[#111111]"
            style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
          >
            FLEX
          </span>
        </div>

        <div className="mt-3 ml-3 flex flex-col gap-3 border-l-2 border-[#111111] pl-4">
          {IA_GROUPS.map((group) => (
            <div
              key={group.title}
              className="relative rounded-[14px] border border-[#e5e7eb] bg-white p-3.5 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[21px] top-5 size-2 rounded-full bg-[#111111]"
              />
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#6b7280]">
                {group.title}
              </p>
              <ul className="mt-2 space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="text-[13px] text-[#111111]">
                    <span className="font-semibold">{item.name}</span>
                    {"detail" in item && item.detail && (
                      <p className="mt-0.5 text-[11px] leading-snug text-[#534b60]">
                        {item.detail}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* IA Decisions */}
      <div className="mt-4 rounded-[18px] border border-[#e5e7eb] bg-white p-4">
        <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#111111]">
          IA decisions
        </h3>
        <div className="mt-3 flex flex-col gap-3">
          {IA_DECISIONS.map((card) => (
            <div
              key={card.title}
              className="rounded-[12px] border-2 p-3.5 text-[12px] leading-relaxed text-[#111111]"
              style={{
                backgroundColor: card.bg,
                borderColor: card.border,
              }}
            >
              <p className="text-[14px] font-bold">{card.title}</p>
              <p className="mt-2">
                <span className="font-bold">Decision:</span> {card.decision}
              </p>
              <p className="mt-1.5">
                <span className="font-bold">Why:</span> {card.why}
              </p>
              <p className="mt-1.5">
                <span className="font-bold">Result:</span> {card.result}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Persona Card */}
      <div className="mt-4 rounded-[18px] bg-[#9b9ba1]/45 p-3">
        <div className="overflow-hidden rounded-[14px] bg-white p-3.5">
          <img
            src="/assets/flex-persona-alex.png"
            alt="Alex, Founder / CEO working at a desk with a laptop"
            className="h-[180px] w-full rounded-[10px] object-cover"
            loading="lazy"
          />
          <h3 className="mt-3.5 text-[15px] font-bold text-[#111111]">
            Persona : Alex, Founder / CEO (primary)
          </h3>
          <ul className="mt-2.5 space-y-2 text-[12px] leading-snug text-[#111111]">
            {PERSONA_POINTS.map(([label, text]) => (
              <li key={label}>
                <span className="font-bold">• {label}:</span> {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
