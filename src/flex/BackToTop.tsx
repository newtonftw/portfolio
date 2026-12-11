import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Floating "go to top" button — appears once the visitor has scrolled down. */
export default function BackToTop({ variant = "purple" }: { variant?: "purple" | "flex" | "green" }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={goTop}
          aria-label="Go to top"
          title="Go to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          className={`fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            variant === "flex"
              ? "bg-[#282828] shadow-[0_10px_30px_-8px_rgba(40,40,40,0.5)] hover:bg-[#145aaf] focus-visible:outline-[#338cff]"
              : variant === "green"
              ? "bg-[#217a4b] shadow-[0_10px_30px_-8px_rgba(19,64,48,0.55)] hover:bg-[#134030] focus-visible:outline-[#91be44]"
              : "bg-[#5c32a6] shadow-[0_10px_30px_-8px_rgba(92,50,166,0.6)] hover:bg-[#20182d] focus-visible:outline-[#5c32a6]"
          } sm:bottom-8 sm:right-8`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="M5 12l7-7 7 7" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
