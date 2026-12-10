import { useState } from "react";

const PROBLEM_PILLS = [
  {
    text: "AI spend is hard to forecast, and a failed run often goes unnoticed.",
    bg: "#FFF3E8",
    border: "#FFC596",
  },
  {
    text: "Setting up a first automation feels slow and technical.",
    bg: "#E0F9FA",
    border: "#94E8EB",
  },
  {
    text: "Non-technical users are blocked by code-heavy tools.",
    bg: "#E6F2FF",
    border: "#84BBFD",
  },
] as const;

const INTEGRATIONS = [
  { name: "HubSpot", category: "CRM", color: "#FF7A59", badge: "H" },
  { name: "Salesforce", category: "CRM", color: "#00A1E0", badge: "SF" },
  { name: "Slack", category: "Communication", color: "#4A154B", badge: "#" },
  { name: "Gmail", category: "CRM", color: "#EA4335", badge: "M" },
  { name: "Notion", category: "Productivity", color: "#111111", badge: "N" },
  { name: "Stripe", category: "Finance", color: "#635BFF", badge: "S" },
] as const;

const RESPONSE_ROWS = [
  {
    problem: "Slow, intimidating setup",
    response:
      'A 6-step onboarding that says "Setup takes about 3 minutes" and recommends templates based on role and goals',
    bg: "#E6F2FF",
    border: "#84BBFD",
  },
  {
    problem: "Hard to start from scratch",
    response:
      'A Templates library with filters, step counts and usage counts as social proof, plus "Use template" or "Create New" on the Workflows page',
    bg: "#FFF3E8",
    border: "#FFC596",
  },
  {
    problem: "No visibility into runs",
    response:
      "The Overview dashboard has KPI cards and a Recent Executions table, and the Executions page has status filter tabs (Success, Running, Failed, Pending)",
    bg: "#E2F9EB",
    border: "#7CE3A6",
  },
  {
    problem: "Surprise AI bills",
    response:
      "An AI Cost page with a 7-day total, cost per execution, projected month, cost by model and a daily cost breakdown",
    bg: "#E0F9FA",
    border: "#94E8EB",
  },
  {
    problem: "Missed or overlapping jobs",
    response:
      "A Schedules weekly calendar with an Active Schedules list showing next run times and Active/Paused states",
    bg: "#FDECEC",
    border: "#F6A5A5",
  },
  {
    problem: "Scattered tools",
    response:
      "Integrations are connected during onboarding (HubSpot, Salesforce, Slack, Gmail, Notion, Stripe)",
    bg: "#F5EEFF",
    border: "#CEABFF",
  },
] as const;

function FlexMark({ size = 48 }: { size?: number }) {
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

/** Crisp vector & Tailwind Problems & Solution sheet for the Flex case study. */
export default function ProblemsSolutionSheet() {
  const [connected, setConnected] = useState<Record<string, boolean>>({});

  const toggleConnect = (name: string) => {
    setConnected((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="bg-white p-5 text-[#111111] sm:p-8 lg:p-10">
      {/* Problems Heading */}
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#20182d] sm:text-4xl">
        Problems
      </h2>

      {/* Primary full-width problem statement */}
      <div className="mt-5 rounded-[10px] border-2 border-[#CEABFF] bg-[#F5EEFF] px-4 py-3.5 sm:px-5 sm:py-4">
        <p className="text-[14px] font-bold leading-snug text-[#111111] sm:text-[16px]">
          Teams run automations across many tools and AI models, but nothing
          shows what is running, what failed or what it costs.
        </p>
      </div>

      {/* Middle split: Problem pills + Solution lockup (left) & Onboarding UI (right) */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-4 lg:col-span-5">
          {PROBLEM_PILLS.map((pill) => (
            <div
              key={pill.text}
              className="rounded-[10px] border-2 px-4 py-3.5 sm:px-5 sm:py-4"
              style={{ backgroundColor: pill.bg, borderColor: pill.border }}
            >
              <p className="text-[14px] font-bold leading-snug text-[#111111] sm:text-[15px]">
                {pill.text}
              </p>
            </div>
          ))}

          {/* Solution lockup */}
          <div className="pt-4 sm:pt-6">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[#534b60] sm:text-2xl">
              Solution
            </h3>
            <div className="mt-4 flex items-center gap-4">
              <div className="rounded-[16px] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.35)]">
                <FlexMark size={64} />
              </div>
              <span
                className="text-[28px] font-extrabold tracking-[0.26em] text-[#111111] sm:text-[32px]"
                style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
              >
                FLEX
              </span>
            </div>
            <p className="mt-4 text-[14px] font-bold text-[#111111] sm:text-[15px]">
              AI automation platform with built-in monitoring
            </p>
          </div>
        </div>

        {/* Right: Onboarding "Connect your tools" preview */}
        <div className="rounded-[16px] border border-[#e5e7eb] bg-[#f7f7f8] p-4 sm:p-6 lg:col-span-7">
          <div className="mx-auto max-w-[440px]">
            <div className="flex items-center gap-2.5">
              <FlexMark size={26} />
              <span
                className="text-[13px] font-extrabold tracking-[0.24em] text-[#111111]"
                style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
              >
                FLEX
              </span>
            </div>

            <h4 className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-[#111111]">
              Connect your tools
            </h4>
            <p className="mt-0.5 text-[12px] text-[#6b7280]">
              Connect the tools you already use. You can add more later.
            </p>

            <div className="mt-4 space-y-2">
              {INTEGRATIONS.map((tool) => {
                const isConnected = !!connected[tool.name];
                return (
                  <div
                    key={tool.name}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-[#e5e7eb] bg-white px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex size-7 shrink-0 items-center justify-center rounded-[7px] text-[11px] font-bold text-white"
                        style={{ backgroundColor: tool.color }}
                      >
                        {tool.badge}
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold leading-tight text-[#111111]">
                          {tool.name}
                        </p>
                        <p className="text-[11px] text-[#6b7280]">
                          {tool.category}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleConnect(tool.name)}
                      className={`rounded-[7px] px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        isConnected
                          ? "bg-[#eee7fb] text-[#5c32a6]"
                          : "bg-[#18181b] text-white hover:bg-[#3f3f46]"
                      }`}
                    >
                      {isConnected ? "Connected ✓" : "Connect"}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 rounded-[9px] bg-[#18181b] py-2.5 text-center text-[12px] font-semibold text-white">
              Skip for now
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-[#6b7280]">
              <div className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
                <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
                <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
                <span className="h-1.5 w-4 rounded-full bg-[#18181b]" />
                <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
                <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
              </div>
              <span>Step 4 of 6</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Problem -> Design response table */}
      <div className="mt-8 rounded-[18px] border border-[#e5e7eb] bg-white p-3.5 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.12)] sm:mt-10 sm:p-5">
        <div className="flex items-center justify-between rounded-t-[10px] bg-[#eeeeee] px-4 py-3 text-[13px] font-bold text-[#111111] sm:px-5 sm:py-3.5 sm:text-[15px]">
          <span>Problem</span>
          <span>Design response</span>
        </div>

        <div className="mt-2 space-y-2">
          {RESPONSE_ROWS.map((row) => (
            <div
              key={row.problem}
              className="flex flex-col gap-1.5 rounded-[8px] border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5 sm:py-3.5"
              style={{ backgroundColor: row.bg, borderColor: row.border }}
            >
              <p className="text-[14px] font-bold text-[#111111] sm:w-[38%] sm:text-[15px]">
                {row.problem}
              </p>
              <p className="text-[13px] leading-relaxed text-[#20182d] sm:w-[62%] sm:text-right sm:text-[14px]">
                {row.response}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
