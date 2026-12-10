type FlowNode = {
  label: string;
  bg: string;
  border: string;
  shape?: "start" | "end";
};

const MAIN_USER_FLOW: ReadonlyArray<FlowNode> = [
  { label: "Sign up", bg: "#F5EEFF", border: "#CEABFF", shape: "start" },
  { label: "Welcome", bg: "#E0F9FA", border: "#94E8EB" },
  { label: "About you", bg: "#FDECEC", border: "#F6A8A8" },
  { label: "What will you automate?", bg: "#E3FAEE", border: "#8CE3B4" },
  { label: "Connect tools", bg: "#FFF3E8", border: "#FFC596" },
  { label: "Invite team", bg: "#E6F2FF", border: "#84BBFD" },
  { label: "You're all set", bg: "#F5EEFF", border: "#CEABFF" },
  { label: "Overview dashboard", bg: "#E3FAEE", border: "#8CE3B4" },
  { label: "Create workflow", bg: "#FFF3E8", border: "#FFC596" },
  { label: "Schedule it", bg: "#E6F2FF", border: "#84BBFD" },
  { label: "Monitor in Executions", bg: "#FDECEC", border: "#F6A8A8" },
  { label: "Analyze spend in Analytics → AI Cost", bg: "#E3FAEE", border: "#8CE3B4" },
  { label: "Fix failures / optimize", bg: "#F5EEFF", border: "#CEABFF", shape: "end" },
];

const RETURNING_USER_FLOW: ReadonlyArray<FlowNode> = [
  { label: "Overview", bg: "#F5EEFF", border: "#B78BFA", shape: "start" },
  { label: "A Failed run is spotted", bg: "#E0F9FA", border: "#94E8EB" },
  { label: "Executions (filter by Failed)", bg: "#FDECEC", border: "#F08C8C" },
  { label: "Open the workflow", bg: "#E3FAEE", border: "#78D8A6" },
  { label: "Fix it", bg: "#FFF3E8", border: "#FFC596" },
  { label: "Re-run", bg: "#E6F2FF", border: "#84BBFD" },
  { label: "Check AI Cost", bg: "#F5EEFF", border: "#CEABFF", shape: "end" },
];

function FlowColumn({ nodes }: { nodes: ReadonlyArray<FlowNode> }) {
  return (
    <div className="flex flex-col items-center">
      {nodes.map((node, index) => {
        const radiusClass =
          node.shape === "start"
            ? "rounded-t-[14px] rounded-b-[4px]"
            : node.shape === "end"
              ? "rounded-t-[4px] rounded-b-[14px]"
              : "rounded-[4px]";

        return (
          <div key={node.label} className="flex flex-col items-center">
            {index > 0 && (
              <div className="h-3.5 w-[1.5px] bg-[#111111]" aria-hidden="true" />
            )}
            <div
              className={`border px-3.5 py-2 text-center text-[12px] font-semibold leading-tight text-[#111111] sm:px-4 sm:text-[13px] ${radiusClass}`}
              style={{
                backgroundColor: node.bg,
                borderColor: node.border,
              }}
            >
              {node.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Resolution-independent User Flow sheet for the Flex case study. */
export default function UserFlowSheet() {
  return (
    <div
      className="p-5 text-[#111111] sm:p-8 lg:p-10"
      style={{
        backgroundColor: "#f6f6f8",
        backgroundImage: "radial-gradient(#d5d5dc 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#111111] sm:text-3xl">
        User <span className="text-[#6b6870]">flow</span>
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Main User Flow */}
        <div className="flex flex-col">
          <h3 className="mb-4 text-center font-mono text-[15px] font-bold text-[#111111] sm:text-[17px]">
            Main User Flow
          </h3>
          <div className="flex flex-1 items-stretch gap-2 sm:gap-3">
            {/* Left accent bar */}
            <div className="flex w-2 shrink-0 flex-col gap-1 sm:w-2.5" aria-hidden="true">
              <div className="flex-[3] rounded-full bg-gradient-to-b from-[#9dc9ff] to-[#68a8ff]" />
              <div className="flex-1 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d6ef5]" />
            </div>

            <div className="flex flex-1 items-center justify-center rounded-[24px] border border-[#e5e7eb] bg-white px-4 py-8 sm:rounded-[28px] sm:px-6 sm:py-10">
              <FlowColumn nodes={MAIN_USER_FLOW} />
            </div>

            {/* Right accent bar */}
            <div className="flex w-2 shrink-0 flex-col gap-1 sm:w-2.5" aria-hidden="true">
              <div className="flex-1 rounded-full bg-gradient-to-b from-[#9dc9ff] to-[#68a8ff]" />
              <div className="flex-[2] rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d6ef5]" />
            </div>
          </div>
        </div>

        {/* Returning Users Flow */}
        <div className="flex flex-col">
          <h3 className="mb-4 text-center font-mono text-[15px] font-bold text-[#111111] sm:text-[17px]">
            Returning Users Flow
          </h3>
          <div className="flex flex-1 items-stretch gap-2 sm:gap-3">
            {/* Left accent bar */}
            <div className="flex w-2 shrink-0 flex-col gap-1 sm:w-2.5" aria-hidden="true">
              <div className="flex-1 rounded-full bg-[#d8fdeb]" />
              <div className="flex-[3] rounded-full bg-gradient-to-b from-[#86efbf] to-[#6be3ad]" />
            </div>

            <div className="flex flex-1 items-center justify-center rounded-[24px] border border-[#e5e7eb] bg-white px-4 py-8 sm:rounded-[28px] sm:px-6 sm:py-10">
              <FlowColumn nodes={RETURNING_USER_FLOW} />
            </div>

            {/* Right accent bar */}
            <div className="flex w-2 shrink-0 flex-col gap-1 sm:w-2.5" aria-hidden="true">
              <div className="flex-[2] rounded-full bg-[#d8fdeb]" />
              <div className="flex-1 rounded-full bg-gradient-to-b from-[#86efbf] to-[#6be3ad]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
