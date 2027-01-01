import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const WORDMARK_LETTERS = "INDRAJEET".split("");

function ScrollLetter({
  char,
  index,
  progress,
}: {
  char: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.03 + index * 0.055;
  const end = Math.min(start + 0.48, 0.99);
  const y = useTransform(progress, [start, end], ["125%", "0%"]);
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.span style={{ y, opacity }} className="inline-block will-change-transform">
      {char}
    </motion.span>
  );
}

export type FooterTheme =
  | "portfolio"
  | "flex"
  | "localgrocer"
  | "firstshow"
  | "healthease"
  | "tokimoki"
  | "format"
  | "eatin";

const FOOTER_THEMES: Record<
  FooterTheme,
  {
    bg: string;
    border: string;
    muted: string;
    text: string;
    accent: string;
    wordmark: string;
  }
> = {
  portfolio: {
    bg: "bg-[#0e0d0b]",
    border: "border-[#f4f1ea]/12",
    muted: "text-[#9e978c]",
    text: "text-[#f4f1ea]",
    accent: "text-[#c89b54]",
    wordmark: "text-[#f4f1ea]/90",
  },
  flex: {
    bg: "bg-[#f7f7f7]",
    border: "border-[#e5e5e5]",
    muted: "text-[#6a6a6a]",
    text: "text-[#282828]",
    accent: "text-[#145aaf]",
    wordmark: "text-[#282828]/90",
  },
  localgrocer: {
    bg: "bg-[#f6f9f4]",
    border: "border-[#dde8d8]",
    muted: "text-[#4a6358]",
    text: "text-[#134030]",
    accent: "text-[#217a4b]",
    wordmark: "text-[#134030]/90",
  },
  firstshow: {
    bg: "bg-[#191816]",
    border: "border-[#2c2a26]",
    muted: "text-[#a9b2a9]",
    text: "text-white",
    accent: "text-[#4ade5a]",
    wordmark: "text-white/90",
  },
  healthease: {
    bg: "bg-[#f4f7fc]",
    border: "border-[#dbe4f3]",
    muted: "text-[#475569]",
    text: "text-[#172554]",
    accent: "text-[#3f6ac2]",
    wordmark: "text-[#172554]/90",
  },
  tokimoki: {
    bg: "bg-[#0b0912]",
    border: "border-[#2a223d]",
    muted: "text-[#b8b0cc]",
    text: "text-[#f5f3ff]",
    accent: "text-[#c084fc]",
    wordmark: "text-[#f5f3ff]/90",
  },
  format: {
    bg: "bg-[#0a0a0b]",
    border: "border-white/10",
    muted: "text-[#a1a1aa]",
    text: "text-white",
    accent: "text-white",
    wordmark: "text-white/90",
  },
  eatin: {
    bg: "bg-[#151823]",
    border: "border-white/10",
    muted: "text-[#9aa3b2]",
    text: "text-[#f3ecdc]",
    accent: "text-[#e59a2e]",
    wordmark: "text-[#f3ecdc]/90",
  },
};

export default function SiteFooter({ theme = "portfolio" }: { theme?: FooterTheme }) {
  const t = FOOTER_THEMES[theme];
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Smoothly extend each scroll-driven step by 200ms so the animation settles longer.
  const smoothProgress = useMotionValue(scrollYProgress.get());
  useEffect(() => {
    let controls: ReturnType<typeof animate> | null = null;
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      controls?.stop();
      controls = animate(smoothProgress, latest, {
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1],
      });
    });
    return () => {
      unsubscribe();
      controls?.stop();
    };
  }, [scrollYProgress, smoothProgress]);

  const directoryY = useTransform(smoothProgress, [0, 0.85], [64, 0]);
  const directoryOpacity = useTransform(smoothProgress, [0, 0.65], [0.1, 1]);
  const wordmarkScale = useTransform(smoothProgress, [0, 1], [0.84, 1]);
  const wordmarkY = useTransform(smoothProgress, [0, 1], [56, 0]);
  const bottomY = useTransform(smoothProgress, [0.4, 1], [28, 0]);
  const bottomOpacity = useTransform(smoothProgress, [0.4, 1], [0.15, 1]);

  return (
    <footer
      ref={footerRef}
      className={`relative z-10 w-full overflow-x-clip border-t ${t.bg} ${t.border} ${t.text}`}
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-8 sm:px-8 sm:pt-20 lg:px-[80px]">
        {/* Top multi-column directory */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: directoryY, opacity: directoryOpacity }}
          className="grid grid-cols-2 gap-10 will-change-transform sm:grid-cols-4 lg:gap-12"
        >
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
            <p className={`text-[12px] font-bold uppercase tracking-[1.65px] ${t.accent}`}>
              Indrajeet
            </p>
            <p className={`text-[15px] leading-[23px] ${t.muted}`}>
              Product &amp; UI/UX Design by Indrajeet Kumar. Crafting clear digital
              products from research to code.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className={`text-[12px] font-bold uppercase tracking-[1.65px] ${t.muted}`}>
              Projects
            </p>
            <ul className="flex flex-col gap-2 text-[15px] font-medium">
              <li><a href="/flex/" className="hover:opacity-75 transition-opacity">Flex</a></li>
              <li><a href="/localgrocer/" className="hover:opacity-75 transition-opacity">Local Grocer</a></li>
              <li><a href="/firstshow/" className="hover:opacity-75 transition-opacity">First Show</a></li>
              <li><a href="/healthease/" className="hover:opacity-75 transition-opacity">HealthEase</a></li>
              <li><a href="/tokimoki/" className="hover:opacity-75 transition-opacity">Toki Moki</a></li>
              <li><a href="/format/" className="hover:opacity-75 transition-opacity">Format</a></li>
              <li><a href="/eatin/" className="hover:opacity-75 transition-opacity">EatIn</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <p className={`text-[12px] font-bold uppercase tracking-[1.65px] ${t.muted}`}>
              Explore
            </p>
            <ul className="flex flex-col gap-2 text-[15px] font-medium">
              <li><a href="/#top" className="hover:opacity-75 transition-opacity">Home</a></li>
              <li><a href="/#work" className="hover:opacity-75 transition-opacity">Selected Work</a></li>
              <li><a href="/#contact" className="hover:opacity-75 transition-opacity">Contact</a></li>
              <li>
                <a
                  href="/Indrajeet-Kumar-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Resume / CV ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <p className={`text-[12px] font-bold uppercase tracking-[1.65px] ${t.muted}`}>
              Connect
            </p>
            <ul className="flex flex-col gap-2 text-[15px] font-medium">
              <li>
                <a
                  href="mailto:indrajeet.kumar06092003@gmail.com"
                  className="hover:opacity-75 transition-opacity"
                >
                  Email ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.behance.net/indrajeetkumar0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Behance ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/stillindrajeet/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-toki-moki"))}
                  className={`text-left font-bold ${t.accent} hover:opacity-80 transition-opacity`}
                >
                  Ask Toki Moki →
                </button>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Oversized Milkshake-style wordmark with scroll-linked letter reveal */}
        <div
          className="mt-14 overflow-hidden border-t border-b py-6 sm:mt-20 sm:py-10"
          style={{ borderColor: "inherit" }}
        >
          <motion.p
            className={`flex select-none justify-center font-bold uppercase leading-[0.86] tracking-[-0.045em] will-change-transform ${t.wordmark}`}
            style={
              prefersReducedMotion
                ? { fontSize: "clamp(2.4rem, 11.2vw, 10rem)" }
                : {
                    fontSize: "clamp(2.4rem, 11.2vw, 10rem)",
                    scale: wordmarkScale,
                    y: wordmarkY,
                  }
            }
          >
            {WORDMARK_LETTERS.map((char, i) =>
              prefersReducedMotion ? (
                <span key={i} className="inline-block">
                  {char}
                </span>
              ) : (
                <ScrollLetter key={i} char={char} index={i} progress={smoothProgress} />
              )
            )}
          </motion.p>
        </div>

        {/* Bottom bar */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bottomY, opacity: bottomOpacity }}
          className={`mt-6 flex flex-col items-start justify-between gap-2 text-[14px] will-change-transform sm:flex-row sm:items-center ${t.muted}`}
        >
          <p>© {new Date().getFullYear()} Indrajeet Kumar. All rights reserved.</p>
          <p>UI/UX &amp; Product Design Portfolio</p>
        </motion.div>
      </div>
    </footer>
  );
}
