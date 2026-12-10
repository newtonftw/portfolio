/** Crisp vector Flex app icon mark (dark or inverted light variant). */
function FlexMark({
  size = 44,
  inverted = false,
}: {
  size?: number;
  inverted?: boolean;
}) {
  const bg = inverted ? "#FFFFFF" : "#000000";
  const topSegment = inverted ? "#000000" : "#FFFFFF";
  const centerFill = inverted ? "#FFFFFF" : "#000000";
  const dotFill = inverted ? "#000000" : "#FFFFFF";
  const bottomSegment = inverted ? "#737373" : "#CCCCCC";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill={bg} />
      <g transform="rotate(45 32 32)">
        <rect x="13" y="25" width="13" height="14" fill={topSegment} />
        <rect x="26" y="25" width="12" height="14" fill={centerFill} />
        <circle cx="32" cy="32" r="2.2" fill={dotFill} />
        <rect x="38" y="25" width="13" height="14" fill={bottomSegment} />
      </g>
    </svg>
  );
}

const COLOR_SWATCHES = [
  {
    name: "Jet Black",
    swatch: "#000000",
    hex: "#000000",
    rgb: "0 / 0 / 0",
    cmyk: "0 / 0 / 0 / 100",
  },
  {
    name: "Pure White",
    swatch: "#FFFFFF",
    hex: "#FFFFFF",
    rgb: "255 / 255 / 255",
    cmyk: "0 / 0 / 0 / 0",
  },
  {
    name: "Slate Silver",
    swatch: "#CCCCCC",
    hex: "#CCCCCC",
    rgb: "204 / 204 / 204",
    cmyk: "0 / 0 / 0 / 20",
  },
] as const;

const SPEC_ITEMS = [
  {
    code: "01",
    label: "CLEAR SPACE",
    title: "Reserve 1× on every side.",
    detail: "1× equals the cap height of E.",
  },
  {
    code: "02",
    label: "ICON GEOMETRY",
    title: "45° descending diagonal.",
    detail: "Radius = 10 at a 62 px icon height.",
  },
  {
    code: "03",
    label: "LOCKUP RATIO",
    title: "Width ≈ 2.74 × height.",
    detail: "Measure the visible artwork bounds.",
  },
] as const;

/** Vector Brand Identity & Logo Specifications sheet for the Flex case study. */
export default function BrandIdentitySheet() {
  return (
    <div className="bg-[#f6f6f8] p-5 text-[#111111] sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-wrap items-baseline gap-x-2">
        <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#111111] sm:text-3xl">
          Brand Identity &amp; Logo{" "}
          <span className="text-[#6b6870]">Specifications</span>
        </h2>
      </div>

      {/* Row 1: Primary Lockup + Construction & Clear Space */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#534b60]">
            Primary Lockup
          </p>
          <div className="relative flex flex-1 items-center justify-center rounded-[12px] border border-[#e5e7eb] bg-white px-4 py-8 sm:px-6 sm:py-12">
            {/* Subtle corner registration marks */}
            <span className="absolute left-3 top-3 size-2 border-l border-t border-[#d1d5db]" />
            <span className="absolute right-3 top-3 size-2 border-r border-t border-[#d1d5db]" />
            <span className="absolute bottom-3 left-3 size-2 border-b border-l border-[#d1d5db]" />
            <span className="absolute bottom-3 right-3 size-2 border-b border-r border-[#d1d5db]" />

            <div className="flex items-center gap-3.5 sm:gap-5">
              <FlexMark size={56} />
              <span
                className="text-[24px] font-extrabold tracking-[0.26em] text-[#111111] sm:text-[32px]"
                style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
              >
                FLEX
              </span>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-[#6b6870]">
            The default mark for brand and product communications.
          </p>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#534b60]">
            Construction &amp; Clear Space
          </p>
          <div className="grid flex-1 grid-cols-1 overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white sm:grid-cols-12">
            {/* Blueprint grid diagram */}
            <div
              className="relative flex min-h-[210px] flex-col items-center justify-center p-6 sm:col-span-8"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #f3f4f6 1px, transparent 1px), linear-gradient(to bottom, #f3f4f6 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            >
              <div className="relative border border-dashed border-[#9ca3af] bg-[#f3f4f6]/60 px-6 py-5">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] font-medium text-[#6b7280]">
                  1×
                </span>
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[9px] font-medium text-[#6b7280]">
                  1×
                </span>
                <span className="absolute -left-4 top-1/2 -translate-y-1/2 text-[9px] font-medium text-[#6b7280]">
                  1×
                </span>
                <span className="absolute -right-4 top-1/2 -translate-y-1/2 text-[9px] font-medium text-[#6b7280]">
                  1×
                </span>

                <div className="flex items-center gap-3.5 border border-dotted border-[#cbd5e1] bg-white px-3 py-2.5">
                  <FlexMark size={46} />
                  <span
                    className="text-[20px] font-extrabold tracking-[0.24em] text-[#111111]"
                    style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
                  >
                    FLEX
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-[10px] font-medium text-[#6b7280] sm:gap-4">
                <span>R20</span>
                <span className="h-px w-6 bg-[#9ca3af] sm:w-12" />
                <span>W ≈ 2.74H</span>
                <span className="h-px w-6 bg-[#9ca3af] sm:w-12" />
                <span>45°</span>
              </div>
            </div>

            {/* Technical callouts */}
            <div className="flex flex-col justify-between divide-y divide-[#e5e7eb] border-t border-[#e5e7eb] bg-white p-4 sm:col-span-4 sm:border-l sm:border-t-0">
              {SPEC_ITEMS.map((item) => (
                <div key={item.code} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#6b7280]">
                    {item.code} &nbsp;{item.label}
                  </p>
                  <p className="mt-1 text-[12px] font-bold leading-snug text-[#111111]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#6b6870]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Logo Variations & Minimum Sizes */}
      <div className="mt-6">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#534b60]">
          Logo Variations &amp; Minimum Sizes
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
            <div className="flex h-[88px] items-center justify-center">
              <div className="flex items-center gap-3">
                <FlexMark size={34} />
                <span
                  className="text-[14px] font-extrabold tracking-[0.26em] text-[#111111]"
                  style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
                >
                  FLEX
                </span>
              </div>
            </div>
            <div className="border-t border-[#f1f5f9] px-4 py-3">
              <p className="text-[12px] font-bold text-[#111111]">
                Primary Horizontal Lockup
              </p>
              <p className="mt-0.5 text-[10px] text-[#6b6870]">
                128 px digital &nbsp;/&nbsp; 30 mm print
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
            <div className="flex h-[88px] flex-col items-center justify-center gap-2">
              <FlexMark size={28} />
              <span
                className="text-[11px] font-extrabold tracking-[0.3em] text-[#111111]"
                style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
              >
                FLEX
              </span>
            </div>
            <div className="border-t border-[#f1f5f9] px-4 py-3">
              <p className="text-[12px] font-bold text-[#111111]">
                Stacked Vertical Lockup
              </p>
              <p className="mt-0.5 text-[10px] text-[#6b6870]">
                72 px digital &nbsp;/&nbsp; 18 mm print
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
            <div className="flex h-[88px] items-center justify-center">
              <FlexMark size={34} />
            </div>
            <div className="border-t border-[#f1f5f9] px-4 py-3">
              <p className="text-[12px] font-bold text-[#111111]">
                Standalone App Icon / Favicon
              </p>
              <p className="mt-0.5 text-[10px] text-[#6b6870]">
                24 px digital &nbsp;/&nbsp; 6 mm print
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Color Palette + Typography & Contrast */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#534b60]">
            Color Palette
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {COLOR_SWATCHES.map((color) => (
              <div
                key={color.name}
                className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white"
              >
                <div
                  className="h-14 w-full border-b border-[#f1f5f9]"
                  style={{ backgroundColor: color.swatch }}
                />
                <div className="p-3">
                  <p className="text-[12px] font-bold text-[#111111]">
                    {color.name}
                  </p>
                  <dl className="mt-1.5 space-y-0.5 text-[9px] text-[#6b6870]">
                    <div className="flex justify-between gap-2">
                      <dt>HEX</dt>
                      <dd className="font-mono text-[#111111]">{color.hex}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>RGB</dt>
                      <dd className="font-mono">{color.rgb}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>CMYK</dt>
                      <dd className="font-mono">{color.cmyk}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-[#6b6870]">
            CMYK values are nominal; confirm against the print profile.
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#534b60]">
            Typography &amp; Contrast
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Type specimen */}
            <div className="flex flex-col justify-between rounded-[12px] border border-[#e5e7eb] bg-white p-3.5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#6b7280]">
                  MANROPE / EXTRABOLD
                </p>
                <p
                  className="mt-2 text-[26px] font-extrabold leading-none tracking-[0.18em] text-[#111111]"
                  style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
                >
                  FLEX
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.08em] text-[#6b7280]">
                  GEOMETRIC SANS / +15% TRACKING
                </p>
              </div>
              <p className="mt-3 border-t border-[#f1f5f9] pt-2 text-[9px] text-[#6b6870]">
                Specimen only; use supplied logo artwork.
              </p>
            </div>

            {/* Light Mode */}
            <div className="flex flex-col justify-between rounded-[12px] border border-[#e5e7eb] bg-white p-3.5">
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#6b7280]">
                LIGHT MODE
              </p>
              <div className="my-3 flex items-center justify-center gap-2.5">
                <FlexMark size={28} />
                <span
                  className="text-[12px] font-extrabold tracking-[0.26em] text-[#111111]"
                  style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
                >
                  FLEX
                </span>
              </div>
              <p className="border-t border-[#f1f5f9] pt-2 text-[10px] text-[#6b6870]">
                Black mark on Pure White
              </p>
            </div>

            {/* Dark Mode */}
            <div className="flex flex-col justify-between rounded-[12px] border border-[#111111] bg-[#000000] p-3.5 text-white">
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#a1a1aa]">
                DARK MODE
              </p>
              <div className="my-3 flex items-center justify-center gap-2.5">
                <FlexMark size={28} inverted />
                <span
                  className="text-[12px] font-extrabold tracking-[0.26em] text-white"
                  style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
                >
                  FLEX
                </span>
              </div>
              <p className="border-t border-white/15 pt-2 text-[10px] text-[#d4d4d8]">
                White mark on Jet Black
              </p>
            </div>
          </div>
          <p className="mt-2 text-[10px] text-[#6b6870]">
            Use black on light and white on dark. Avoid low-contrast or busy
            backgrounds.
          </p>
        </div>
      </div>
    </div>
  );
}
