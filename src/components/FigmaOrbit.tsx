/**
 * A small Figma logo that travels around the edge of its (relatively positioned)
 * parent — used on the home page around the introduction card.
 * Decorative only: hidden from assistive tech and ignores the pointer.
 */
export default function FigmaOrbit() {
  return (
    <div aria-hidden="true" className="figma-orbit pointer-events-none absolute left-0 top-0 z-20">
      <div className="figma-orbit-badge flex size-[34px] items-center justify-center rounded-full border border-[#e2dbee] bg-white shadow-[0_8px_22px_-6px_rgba(92,50,166,0.45)] sm:size-[46px]">
        <img
          src="/assets/logos/figma.svg"
          alt=""
          width={24}
          height={24}
          draggable={false}
          className="block size-[18px] select-none object-contain sm:size-[26px]"
        />
      </div>
    </div>
  );
}
