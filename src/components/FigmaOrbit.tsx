/**
 * Tool logos that travel around the edge of their (relatively positioned) parent —
 * used on the home page around the introduction card. Figma leads and the rest
 * follow a little behind on the same path.
 * Decorative only: hidden from assistive tech and ignores the pointer.
 */
const LOGOS = [
  { name: "figma", src: "/assets/logos/figma.svg", delay: "-12.0s" },
  { name: "notion", src: "/assets/logos/notion.svg", delay: "-10.8s" },
  { name: "claude", src: "/assets/logos/claude.svg", delay: "-9.6s" },
  { name: "chatgpt", src: "/assets/logos/chatgpt.svg", delay: "-8.4s" },
  { name: "gemini", src: "/assets/logos/gemini.svg", delay: "-7.2s" },
  { name: "behance", src: "/assets/logos/behance.svg", delay: "-6.0s" },
  { name: "github", src: "/assets/logos/github.svg", delay: "-4.8s" },
  { name: "vscode", src: "/assets/logos/vscode.svg", delay: "-3.6s" },
  { name: "lovable", src: "/assets/logos/lovable.ico", delay: "-2.4s" },
  { name: "antigravity", src: "/assets/logos/antigravity.ico", delay: "-1.2s" },
  { name: "mobbin", src: "/assets/logos/mobbin.png", delay: "0s" },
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
