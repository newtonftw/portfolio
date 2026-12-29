import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.55, ease: EASE },
};

const SLIDES: ReadonlyArray<{ num: number; src: string }> = [
  { num: 1, src: "/assets/eatin-slide-1.gif" },
  { num: 2, src: "/assets/eatin-slide-2.png" },
  { num: 3, src: "/assets/eatin-slide-3.gif" },
  { num: 4, src: "/assets/eatin-slide-4.gif" },
  { num: 5, src: "/assets/eatin-slide-5.png" },
  { num: 6, src: "/assets/eatin-slide-6.png" },
  { num: 7, src: "/assets/EatIn-slide-7.png" },
];

function SlideImage({ num, src }: { num: number; src: string }) {
  return (
    <motion.section {...fadeUp} className="relative z-10 w-full">
      <img
        src={src}
        alt={`EatIn slide ${num}`}
        className="block h-auto w-full"
        loading={num === 1 ? "eager" : "lazy"}
        decoding="async"
      />
    </motion.section>
  );
}

const GALLERY_IMAGES: ReadonlyArray<{
  src: string;
  alt: string;
  caption: string;
  span: string;
}> = [
  {
    src: "/assets/eatin-gallery-1.png",
    alt: "EatIn freestanding self-order kiosk inside a modern sunlit café",
    caption: "Self-Order Kiosk · Build Your Bowl",
    span: "md:col-span-1",
  },
  {
    src: "/assets/eatin-gallery-2.jpg",
    alt: "Guest tapping the Pay button on the EatIn kiosk screen",
    caption: "Quick Checkout · Tap to Pay",
    span: "md:col-span-1",
  },
  {
    src: "/assets/eatin-gallery-3.jpg",
    alt: "EatIn countertop POS tablet next to a freshly plated paneer tikka bowl",
    caption: "Counter POS · In-Service Context",
    span: "md:col-span-1",
  },
  {
    src: "/assets/eatin-gallery-4.jpg",
    alt: "Two EatIn self-ordering kiosks inside the dining room",
    caption: "Floor Presence · Dual Kiosk Setup",
    span: "md:col-span-1",
  },
];

export default function EatInPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#151823";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length));
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#151823] text-[#f3ecdc]">
        {/* Subtle warm amber POS ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(60% 45% at 88% 12%, rgba(229,154,46,0.16) 0%, transparent 70%), radial-gradient(50% 45% at 10% 72%, rgba(243,236,220,0.06) 0%, transparent 70%)",
          }}
        />

        <BackToTop />
        <SiteNav active="eatin" base="/" theme="eatin" />

        <div className="relative z-10 w-full bg-[#FAF7EE] text-[#151823]">
          <main className="mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-[80px] lg:pt-20">
            <motion.section {...fadeUp} className="max-w-[900px]">
              <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#c97e18] sm:text-[13px]">
                <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#e59a2e]" />
                Point of Sale · 07 / 07
              </p>
              <h1 className="mt-5">
                <img
                  src="/assets/eatin-logo-light.png"
                  alt="EatIn — Point of Sale"
                  className="h-auto w-full max-w-[300px] select-none"
                />
              </h1>
              <p className="mt-5 max-w-[680px] text-[16px] leading-[26px] text-[#475569] sm:text-[20px] sm:leading-[30px]">
                A restaurant point-of-sale experience designed to keep table service, ordering, and billing fast and effortless.
              </p>
              <a
                href="https://www.figma.com/proto/KE4m2Rws6yFOvCixiUWI62/Eat-In?page-id=0%3A1&node-id=2-4&p=f&viewport=229%2C59%2C0.42&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A4"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e59a2e] px-5 py-2.5 text-[14px] font-bold text-[#151823] transition-colors hover:bg-[#f0b152]"
              >
                <span>Open in Figma</span>
                <span aria-hidden="true">↗</span>
              </a>
            </motion.section>
          </main>
        </div>

        {/* Slides 1–7 — edge-to-edge */}
        {SLIDES.map((slide) => (
          <SlideImage key={slide.num} num={slide.num} src={slide.src} />
        ))}

        {/* Interactive Figma Prototype — embed on left, details on right */}
        <motion.section
          {...fadeUp}
          className="relative z-10 w-full bg-[#FAF5EB] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[80px]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-12">
              <div className="overflow-hidden rounded-[20px] border border-black/10 bg-[#0f121b] shadow-[0_24px_60px_-28px_rgba(21,24,35,0.28)]">
                <iframe
                  title="EatIn Interactive Prototype"
                  src="https://embed.figma.com/proto/KE4m2Rws6yFOvCixiUWI62/Eat-In?page-id=0%3A1&node-id=2-4&p=f&viewport=229%2C59%2C0.42&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A4&embed-host=share"
                  className="h-[520px] w-full border-0 sm:h-[640px] lg:h-[760px]"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col items-start">
                <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#c97e18] sm:text-[13px]">
                  <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#e59a2e]" />
                  Interactive Prototype
                </p>
                <h2 className="mt-3 text-[28px] font-bold tracking-[-0.03em] text-[#151823] sm:text-[36px]">
                  Try EatIn Live
                </h2>
                <p className="mt-3 max-w-[420px] text-[15px] leading-[24px] text-[#475569] sm:text-[16px] sm:leading-[26px]">
                  Click through the live POS flow — browse tables, take orders, and run billing directly in Figma.
                </p>
                <a
                  href="https://www.figma.com/proto/KE4m2Rws6yFOvCixiUWI62/Eat-In?page-id=0%3A1&node-id=2-4&p=f&viewport=229%2C59%2C0.42&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e59a2e] px-5 py-2.5 text-[14px] font-bold text-[#151823] transition-colors hover:bg-[#f0b152]"
                >
                  <span>Open in Figma</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Image Gallery — Edge-to-Edge In-Context Kiosk & POS Mockups */}
        <motion.section
          {...fadeUp}
          className="relative z-10 w-full bg-[#FAF5EB] pt-14 sm:pt-20"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-[80px]">
            <div>
              <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[1.65px] text-[#c97e18] sm:text-[13px]">
                <span aria-hidden="true" className="h-[3px] w-6 rounded-[2px] bg-[#e59a2e]" />
                In-Context Gallery
              </p>
              <h2 className="mt-3 text-[28px] font-bold tracking-[-0.03em] text-[#151823] sm:text-[36px]">
                EatIn on the Floor
              </h2>
            </div>
            <p className="max-w-[380px] text-[14px] leading-[22px] text-[#475569] sm:text-right">
              Click any image to view full screen.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-0 sm:grid-cols-2">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.button
                key={img.src}
                type="button"
                onClick={() => setLightboxIndex(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                className="group relative overflow-hidden rounded-none border-0 bg-[#0f121b] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e59a2e]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151823]/90 via-[#151823]/40 to-transparent px-5 pb-4 pt-12">
                  <p className="text-[12px] font-bold uppercase tracking-[1.4px] text-[#e59a2e]">
                    0{i + 1} / 0{GALLERY_IMAGES.length}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#f3ecdc]">{img.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={GALLERY_IMAGES[lightboxIndex].alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            >
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#151823]/80 text-[20px] text-[#f3ecdc] transition-colors hover:bg-[#e59a2e] hover:text-[#151823] sm:right-6 sm:top-6"
              >
                ×
              </button>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
                }}
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#151823]/80 text-[18px] text-[#f3ecdc] transition-colors hover:bg-[#e59a2e] hover:text-[#151823] sm:left-6"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length);
                }}
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#151823]/80 text-[18px] text-[#f3ecdc] transition-colors hover:bg-[#e59a2e] hover:text-[#151823] sm:right-6"
              >
                →
              </button>
              <motion.figure
                key={GALLERY_IMAGES[lightboxIndex].src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
              >
                <img
                  src={GALLERY_IMAGES[lightboxIndex].src}
                  alt={GALLERY_IMAGES[lightboxIndex].alt}
                  className="max-h-[82vh] w-auto rounded-[16px] border border-white/15 object-contain shadow-2xl"
                />
                <figcaption className="text-[14px] font-medium text-[#f3ecdc]">
                  <span className="mr-2 font-bold text-[#e59a2e]">
                    0{lightboxIndex + 1} / 0{GALLERY_IMAGES.length}
                  </span>
                  {GALLERY_IMAGES[lightboxIndex].caption}
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-12 px-4 py-12 sm:px-8 sm:py-16 lg:px-[80px]">
          <div>
            <a
              href="/#eatin"
              className="inline-flex items-center rounded-full bg-[#e59a2e] px-6 py-3 text-[15px] font-bold text-[#151823] transition-colors hover:bg-[#f0b152]"
            >
              ← See more projects
            </a>
          </div>
          <ContactSection theme="eatin" />
        </div>

        <SiteFooter theme="eatin" />
      </div>
    </MotionConfig>
  );
}
