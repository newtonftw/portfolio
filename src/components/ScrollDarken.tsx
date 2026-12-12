import { useEffect } from "react";

const FULL_DARK_AT = 700; // px scrolled before buttons reach full strength

/**
 * Publishes --scroll-p (0 at the top of the page, 1 after FULL_DARK_AT px) on <html>.
 * Elements with the .scroll-darken class start faded and get darker as you scroll.
 */
export default function ScrollDarken() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(Math.max(window.scrollY / FULL_DARK_AT, 0), 1);
      root.style.setProperty("--scroll-p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.style.removeProperty("--scroll-p");
    };
  }, []);
  return null;
}
