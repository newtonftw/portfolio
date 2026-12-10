const COLOR_GROUPS = [
  {
    title: "01 Brand & UI Foregrounds",
    swatches: [
      { name: "Jet Black", hex: "#000000", ratio: "21.00:1 vs #FFFFFF", role: "Brand mark and high-emphasis ink" },
      { name: "Pure White", hex: "#FFFFFF", ratio: "14.74:1 vs #282828", role: "Inverse mark and card surface" },
      { name: "Slate Silver", hex: "#CCCCCC", ratio: "13.08:1 vs #000000", role: "Secondary brand mark tone" },
      { name: "Primary Action", hex: "#282828", ratio: "14.74:1 vs #FFFFFF", role: "Button fill and primary UI text" },
      { name: "Secondary Text", hex: "#6A6A6A", ratio: "5.41:1 vs #FFFFFF", role: "Body copy and detail" },
      { name: "Muted Text", hex: "#747474", ratio: "4.67:1 vs #FFFFFF", role: "Supporting UI text and icons" },
    ],
  },
  {
    title: "02 Surfaces & Borders",
    swatches: [
      { name: "Product Canvas", hex: "#FAFAFA", ratio: "14.13:1 vs #282828", role: "Dashboard and onboarding canvas" },
      { name: "Case Study Sheet", hex: "#F7F7F7", ratio: "13.76:1 vs #282828", role: "Sheet, sidebar and toolbar surface" },
      { name: "Neutral Surface", hex: "#F0F0F0", ratio: "12.94:1 vs #282828", role: "Nested cards and content panels" },
      { name: "Specimen Keyline", hex: "#E5E5E5", ratio: "1.26:1 vs #FFFFFF", role: "Case study card and header rule" },
      { name: "Structural Keyline", hex: "#EAEAEA", ratio: "1.20:1 vs #FFFFFF", role: "Panels, sidebar, checkbox" },
      { name: "Button Outline", hex: "#B7B7B7", ratio: "2.01:1 vs #FFFFFF", role: "Action and filter control outline" },
    ],
  },
  {
    title: "03 Semantic Pairs",
    swatches: [
      { name: "Success / Active", hex: "#4DB885", ratio: "2.32:1 vs #E0FFF0", role: "Successful execution or active schedule" },
      { name: "Success Surface", hex: "#E0FFF0", ratio: "2.32:1 vs #4DB885", role: "Background for success and active" },
      { name: "Warning / Paused", hex: "#FF9F50", ratio: "1.77:1 vs #FFECDC", role: "Paused schedule state" },
      { name: "Error / Failed", hex: "#E32B35", ratio: "3.77:1 vs #FBE6E8", role: "Failed execution" },
      { name: "Info / Running", hex: "#328EFB", ratio: "2.89:1 vs #E6F2FF", role: "Running execution and UI accent" },
      { name: "Pending Surface", hex: "#F5F5F5", ratio: "4.29:1 vs #747474", role: "Pending execution background" },
    ],
  },
] as const;

const SPACING_TOKENS = [
  { label: "xs", px: 4 },
  { label: "sm", px: 8 },
  { label: "md", px: 12 },
  { label: "lg", px: 16 },
  { label: "xl", px: 24 },
  { label: "2xl", px: 32 },
  { label: "3xl", px: 48 },
] as const;

const RADIUS_TOKENS = [
  { label: "4px", value: "4px", role: "Tags" },
  { label: "8px", value: "8px", role: "Inputs & Buttons" },
  { label: "14px", value: "14px", role: "Cards" },
  { label: "22px", value: "22px", role: "Sheets" },
  { label: "100px", value: "100px", role: "Pills" },
] as const;

const ELEVATION_TOKENS = [
  {
    name: "01 / SOFT FLOAT",
    shadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
    note: "Floating panels & popovers",
  },
  {
    name: "02 / BUTTON SHEEN",
    shadow: "inset 2px 2px 4px rgba(255, 255, 255, 0.25)",
    note: "Primary dark action button",
  },
  {
    name: "05 / CARD LIFT",
    shadow: "0 12px 28px -8px rgba(0, 0, 0, 0.08)",
    note: "Elevated case study cards",
  },
  {
    name: "07 / BLUE GLOW",
    shadow: "0 8px 24px -4px rgba(50, 142, 251, 0.25)",
    note: "Active running & info focus",
  },
] as const;

const STATUS_BADGES = [
  { label: "Success", text: "#1f7a4f", bg: "#E0FFF0", border: "#8CE3B4" },
  { label: "Running", text: "#1a68c7", bg: "#E6F2FF", border: "#84BBFD" },
  { label: "Failed", text: "#c81e28", bg: "#FBE6E8", border: "#F6A8A8" },
  { label: "Paused", text: "#b85d10", bg: "#FFECDC", border: "#FFC596" },
  { label: "Pending", text: "#6A6A6A", bg: "#F5F5F5", border: "#E5E5E5" },
] as const;

/** Resolution-independent FLEX Design System sheet for mobile viewports. */
export default function DesignSystemSheet() {
  return (
    <div className="bg-[#f7f7f7] p-4 text-[#111111] sm:p-6">
      <div>
        <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#111111]">
          Design <span className="text-[#666666]">System</span>
        </h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-[#6a6a6a]">
          Visual foundations and interface patterns for FLEX, an AI automation
          platform with built-in monitoring.
        </p>
      </div>

      {/* 01 Color Palette */}
      <section className="mt-6 border-t border-[#e5e5e5] pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
          01 Color Palette
        </p>
        <div className="mt-3 space-y-5">
          {COLOR_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6a6a6a]">
                {group.title}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {group.swatches.map((s) => (
                  <div
                    key={s.name}
                    className="overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white"
                  >
                    <div
                      className="h-9 w-full border-b border-[#ececec]"
                      style={{ backgroundColor: s.hex }}
                    />
                    <div className="p-2.5">
                      <p className="text-[12px] font-bold text-[#111111]">
                        {s.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#555555]">
                        {s.hex}
                      </p>
                      <p className="mt-0.5 text-[9px] text-[#747474]">
                        {s.ratio}
                      </p>
                      <p className="mt-1 text-[10px] leading-snug text-[#6a6a6a]">
                        {s.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 Typography Scale */}
      <section className="mt-6 border-t border-[#e5e5e5] pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
          02 Typography Scale
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2.5">
          <div className="rounded-[10px] border border-[#e5e5e5] bg-white p-3.5">
            <p className="font-mono text-[9px] uppercase text-[#747474]">
              Wordmark · Manrope ExtraBold · +26% tracking
            </p>
            <p
              className="mt-1.5 text-[24px] font-extrabold tracking-[0.26em] text-[#000000]"
              style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
            >
              FLEX
            </p>
          </div>

          <div className="rounded-[10px] border border-[#e5e5e5] bg-white p-3.5">
            <p className="font-mono text-[9px] uppercase text-[#747474]">
              Display · Inter Bold · -4.4% tracking
            </p>
            <p className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.044em] text-[#111111]">
              Design System
            </p>
          </div>

          <div className="rounded-[10px] border border-[#e5e5e5] bg-white p-3.5">
            <p className="font-mono text-[9px] uppercase text-[#747474]">
              Body &amp; UI Copy · Inter Regular / Medium · 14px
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#444444]">
              Keep read-only monitoring separate from workflow building so
              teams can inspect runs and AI cost without accidental edits.
            </p>
          </div>
        </div>
      </section>

      {/* 03 Spacing & Radius */}
      <section className="mt-6 border-t border-[#e5e5e5] pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
          03 Spacing &amp; Radius
        </p>
        <div className="mt-3 rounded-[10px] border border-[#e5e5e5] bg-white p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#6a6a6a]">
            Spacing Scale
          </p>
          <div className="mt-2.5 space-y-2">
            {SPACING_TOKENS.map((t) => (
              <div key={t.label} className="flex items-center gap-3 text-[11px]">
                <span className="w-8 font-mono text-[#6a6a6a]">{t.label}</span>
                <div
                  className="h-2.5 rounded-[3px] bg-[#328EFB]/75"
                  style={{ width: `${t.px * 3}px` }}
                />
                <span className="font-mono text-[10px] text-[#747474]">
                  {t.px}px
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 border-t border-[#f0f0f0] pt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6a6a6a]">
            Corner Radius
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {RADIUS_TOKENS.map((r) => (
              <div
                key={r.label}
                className="flex flex-col items-center border border-[#e5e5e5] bg-[#fafafa] p-2.5 text-center"
                style={{ borderRadius: r.value }}
              >
                <span className="font-mono text-[11px] font-bold text-[#111111]">
                  {r.label}
                </span>
                <span className="mt-0.5 text-[9px] text-[#6a6a6a]">
                  {r.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Elevation & Shadows */}
      <section className="mt-6 border-t border-[#e5e5e5] pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
          04 Elevation &amp; Shadows
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {ELEVATION_TOKENS.map((el) => (
            <div
              key={el.name}
              className="rounded-[12px] border border-[#eaeaea] bg-white p-3"
              style={{ boxShadow: el.shadow }}
            >
              <p className="font-mono text-[9px] font-bold text-[#111111]">
                {el.name}
              </p>
              <p className="mt-1 text-[10px] leading-snug text-[#6a6a6a]">
                {el.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 Core UI Components & States */}
      <section className="mt-6 border-t border-[#e5e5e5] pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
          05 Core UI Components &amp; States
        </p>
        <div className="mt-3 space-y-3 rounded-[10px] border border-[#e5e5e5] bg-white p-3.5">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6a6a6a]">
              Buttons
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-[8px] border border-[#b7b7b7] bg-[#282828] px-3 py-1.5 text-[11px] font-semibold text-white">
                + Create workflow
              </span>
              <span className="rounded-[8px] border border-[#e4e4e4] bg-white px-3 py-1.5 text-[11px] font-medium text-[#282828]">
                Secondary
              </span>
              <span className="rounded-[8px] bg-[#328EFB] px-3 py-1.5 text-[11px] font-semibold text-white">
                Run now
              </span>
            </div>
          </div>

          <div className="border-t border-[#f0f0f0] pt-3">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6a6a6a]">
              Execution Status Badges
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STATUS_BADGES.map((b) => (
                <span
                  key={b.label}
                  className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    color: b.text,
                    backgroundColor: b.bg,
                    borderColor: b.border,
                  }}
                >
                  {b.label}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#f0f0f0] pt-3">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6a6a6a]">
              Global Controls
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-1 min-w-[120px] items-center gap-1.5 rounded-[8px] border border-[#eaeaea] bg-[#fafafa] px-2.5 py-1.5 text-[11px] text-[#747474]">
                <span>Search workflows...</span>
              </div>
              <span className="rounded-[8px] border border-[#e4e4e4] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#6a6a6a]">
                Oct 24 - Nov 24, 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Iconography */}
      <section className="mt-6 border-t border-[#e5e5e5] pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
          06 Iconography
        </p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[
            ["Overview", "M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"],
            ["Analytics", "M4 20V10m6 10V4m6 16v-7m4 7H2"],
            ["Workflows", "M6 5h5v5H6V5Zm7 9h5v5h-5v-5ZM11 7.5h5v6.5"],
            ["Executions", "M8 5v14l11-7L8 5Z"],
            ["Schedules", "M4 7h16v13H4V7Zm4-4v4m8-4v4"],
            ["Templates", "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Z"],
            ["Integrations", "M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6l2.8 2.8M2 12h4m12 0h4"],
            ["Settings", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5v2m0 14v2M3 12h2m14 0h2"],
          ].map(([label, d]) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-[10px] border border-[#e5e5e5] bg-white p-2.5 text-center"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#282828]"
              >
                <path
                  d={d}
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="mt-1.5 text-[9px] font-medium text-[#6a6a6a]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
