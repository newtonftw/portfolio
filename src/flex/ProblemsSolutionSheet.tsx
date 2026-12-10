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

const MATRIX_ROWS = [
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
    bg: "#E3FAEE",
    border: "#8CE3B4",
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
    border: "#F6A8A8",
  },
  {
    problem: "Scattered tools",
    response:
      "Integrations are connected during onboarding (HubSpot, Salesforce, Slack, Gmail, Notion, Stripe)",
    bg: "#F5EEFF",
    border: "#CEABFF",
  },
] as const;

/** Crisp vector Flex app icon mark. */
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

/** Resolution-independent Problems & Design Responses sheet for the Flex case study. */
export default function ProblemsSolutionSheet() {
  const [connected, setConnected] = useState<Record<string, boolean>>({});

  const toggleConnect = (name: string) => {
    setConnected((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="bg-white p-5 text-[#111111] sm:p-8 lg:p-10">
      <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#3f3c42] sm:text-3xl">
        Problems
      </h2>

      {/* Primary problem banner */}
      <div className="mt-5 rounded-[10px] border-2 border-[#CEABFF] bg-[#F5EEFF] px-4 py-3.5 text-[14px] font-bold leading-snug text-[#111111] sm:px-5 sm:py-4 sm:text-[16px]">
        Teams run automations across many tools and AI models, but nothing shows
        what is running, what failed or what it costs.
      </div>

      {/* Left problem pills + Solution lockup | Right interactive onboarding preview */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-4 lg:col-span-5">
          {PROBLEM_PILLS.map((pill) => (
            <div
              key={pill.text}
              className="rounded-[10px] border-2 px-4 py-3.5 text-[14px] font-bold leading-snug text-[#111111] sm:px-5 sm:text-[15px]"
              style={{
                backgroundColor: pill.bg,
                borderColor: pill.border,
              }}
            >
              {pill.text}
            </div>
          ))}

          <div className="mt-4 pt-2">
            <p className="text-[18px] font-bold tracking-[-0.02em] text-[#3f3c42] sm:text-[20px]">
              Solution
            </p>
            <div className="mt-4 flex items-center gap-4">
              <FlexMark size={64} />
              <span
                className="text-[26px] font-extrabold tracking-[0.26em] text-[#111111] sm:text-[30px]"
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

        {/* Onboarding UI preview card */}
        <div className="rounded-[16px] border border-[#e5e7eb] bg-[#f8f8fa] p-4 sm:p-6 lg:col-span-7">
          <div className="mx-auto max-w-[440px] rounded-[14px] border border-[#e5e7eb] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2.5">
              <FlexMark size={26} />
              <span
                className="text-[13px] font-extrabold tracking-[0.22em] text-[#111111]"
                style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
              >
                FLEX
              </span>
            </div>

            <h3 className="mt-4 text-[16px] font-bold text-[#111111]">
              Connect your tools
            </h3>
            <p className="mt-1 text-[11px] text-[#6b7280]">
              Connect the tools you already use. You can add more later.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {INTEGRATIONS.map((item) => {
                const isConnected = Boolean(connected[item.name]);
                return (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-[#eceef2] px-3 py-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="flex size-7 shrink-0 items-center justify-center rounded-[7px] text-[11px] font-bold text-white"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.badge}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-bold text-[#111111]">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-[#6b7280]">
                          {item.category}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleConnect(item.name)}
                      className={`shrink-0 rounded-[6px] px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        isConnected
                          ? "bg-[#eee7fb] text-[#5c32a6]"
                          : "bg-[#1a1a1a] text-white hover:bg-[#333333]"
                      }`}
                    >
                      {isConnected ? "Connected" : "Connect"}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-[8px] bg-[#1a1a1a] py-2.5 text-center text-[12px] font-semibold text-white">
              Skip for now
            </div>

            <div className="mt-4 flex items-center justify-between text-[10px] text-[#6b7280]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-1.5 rounded-full bg-[#d1d5db]" />
                <span className="size-1.5 rounded-full bg-[#d1d5db]" />
                <span className="size-1.5 rounded-full bg-[#d1d5db]" />
                <span className="h-1.5 w-4 rounded-full bg-[#1a1a1a]" />
                <span className="size-1.5 rounded-full bg-[#d1d5db]" />
                <span className="size-1.5 rounded-full bg-[#d1d5db]" />
              </div>
              <span>Step 4 of 6</span>
            </div>
          </div>
        </div>
      </div>

      {/* Problem -> Design response matrix */}
      <div className="mt-8 overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white sm:mt-10">
        <div className="hidden grid-cols-12 border-b border-[#e5e7eb] bg-[#f1f1f3] px-5 py-3.5 text-[14px] font-bold text-[#111111] md:grid">
          <div className="col-span-5">Problem</div>
          <div className="col-span-7">Design response</div>
        </div>

        <div className="divide-y divide-white">
          {MATRIX_ROWS.map((row) => (
            <div
              key={row.problem}
              className="grid grid-cols-1 gap-2 border-b px-4 py-4 last:border-b-0 sm:px-5 md:grid-cols-12 md:items-center md:gap-6"
              style={{
                backgroundColor: row.bg,
                borderColor: row.border,
              }}
            >
              <div className="md:col-span-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#534b60] md:hidden">
                  Problem
                </p>
                <p className="text-[15px] font-bold text-[#111111] sm:text-[16px]">
                  {row.problem}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#534b60] md:hidden">
                  Design response
                </p>
                <p className="text-[13px] leading-relaxed text-[#20182d] sm:text-[14px]">
                  {row.response}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
