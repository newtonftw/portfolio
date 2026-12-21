import { motion } from "motion/react";

export type FooterTheme =
  | "portfolio"
  | "flex"
  | "localgrocer"
  | "firstshow"
  | "healthease"
  | "tokimoki";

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
    bg: "bg-[#0b0912]",
    border: "border-[#2a223d]",
    muted: "text-[#b8b0cc]",
    text: "text-[#f5f3ff]",
    accent: "text-[#c084fc]",
    wordmark: "text-[#f5f3ff]/90",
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
};

export default function SiteFooter({ theme = "portfolio" }: { theme?: FooterTheme }) {
  const t = FOOTER_THEMES[theme];

  return (
    <footer className={`relative z-10 w-full border-t ${t.bg} ${t.border} ${t.text}`}>
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-8 sm:px-8 sm:pt-20 lg:px-[80px]">
        {/* Top multi-column directory */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-12"
        >
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
            <p className={`text-[12px] font-bold uppercase tracking-[1.65px] ${t.accent}`}>
              Format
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
                  href="https://www.behance.net/gallery/259624623/Flex-Ui-Ux-Case-study"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Behance ↗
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

        {/* Oversized Milkshake-style wordmark with staggered letter reveal */}
        <div className="mt-14 overflow-hidden border-t border-b py-6 sm:mt-20 sm:py-10" style={{ borderColor: "inherit" }}>
          <p
            className={`flex select-none justify-center font-bold uppercase leading-[0.86] tracking-[-0.045em] ${t.wordmark}`}
            style={{ fontSize: "clamp(3.6rem, 15.5vw, 13.5rem)" }}
          >
            {"FORMAT".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </p>
        </div>

        {/* Bottom bar */}
        <div className={`mt-6 flex flex-col items-start justify-between gap-2 text-[14px] sm:flex-row sm:items-center ${t.muted}`}>
          <p>© {new Date().getFullYear()} Indrajeet Kumar. All rights reserved.</p>
          <p>UI/UX &amp; Product Design Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
