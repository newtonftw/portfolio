/**
 * Tool logos that travel around the edge of their (relatively positioned) parent —
 * used on the home page around the introduction card. Figma leads; Notion and
 * Claude follow a little behind on the same path.
 * Decorative only: hidden from assistive tech and ignores the pointer.
 */
const LOGOS = [
  { name: "figma", src: "/assets/logos/figma.svg", delay: "-3s" },
  { name: "notion", src: "/assets/logos/notion.svg", delay: "-1.5s" },
  { name: "claude", src: "/assets/logos/claude.svg", delay: "0s" },
] as const;

export default function FigmaOrbit() {
  return (
    <>
      {LOGOS.map((logo) => (
        <div
          key={logo.name}
          aria-hidden="true"
          className="figma-orbit pointer-events-none absolute left-0 top-0 z-20"
          data-logo={logo.name}
          style={{ animationDelay: logo.delay }}
        >
          <div
            className="figma-orbit-badge flex size-[34px] items-center justify-center rounded-full border border-[#e2dbee] bg-white shadow-[0_8px_22px_-6px_rgba(92,50,166,0.45)] sm:size-[46px]"
            style={{ animationDelay: logo.delay }}
          >
            <img
              src={logo.src}
              alt=""
              width={24}
              height={24}
              draggable={false}
              className="block size-[18px] select-none object-contain sm:size-[26px]"
            />
          </div>
        </div>
      ))}
    </>
  );
}
