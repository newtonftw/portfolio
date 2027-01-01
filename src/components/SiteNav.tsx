import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import AskAboutWork from "./AskAboutWork";

type NavKey = "home" | "flex" | "local-grocer" | "first-show" | "healthease" | "toki-moki" | "format" | "eatin";

type NavItem = {
  key: NavKey;
  label: string;
  hash?: string;
  href?: string;
  nodeId: string;
};

const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { key: "home", label: "Home", hash: "#top", nodeId: "2:5" },
  { key: "flex", label: "Flex", nodeId: "7:94" },
  { key: "local-grocer", label: "Local Grocer", hash: "#local-grocer", nodeId: "7:96" },
  { key: "first-show", label: "First Show", hash: "#first-show", nodeId: "7:98" },
];

const MORE_PROJECTS: ReadonlyArray<NavItem> = [
  { key: "healthease", label: "HealthEase", hash: "#healthease", href: "/healthease/", nodeId: "7:100" },
  { key: "toki-moki", label: "Toki Moki", hash: "#toki-moki", href: "/tokimoki/", nodeId: "7:102" },
  { key: "format", label: "Format", href: "/format/", nodeId: "7:104" },
  { key: "eatin", label: "EatIn", hash: "#eatin", href: "/eatin/", nodeId: "7:106" },
];

const BRAND_THEMES = {
  flex: {
    header: "bg-[#f7f7f7]/95 border-[#e5e5e5]",
    selected: "font-bold text-[#282828]",
    idle: "font-medium text-[#6a6a6a] hover:bg-[#ebebeb] hover:text-[#282828]",
    pill: "bg-[#e5e5e5]",
    contact: "bg-[#282828]",
    menuBtn: "border-[#e5e5e5] bg-white text-[#282828] hover:bg-[#ebebeb]",
    drawer: "border-[#e5e5e5] bg-[#f7f7f7]",
    drawerSelected: "bg-[#e5e5e5] font-bold text-[#282828]",
    logo: { href: "/flex/", src: "/assets/flex-logo.png", alt: "Flex", w: 240, h: 96 },
  },
  localgrocer: {
    header: "bg-[#f6f9f4]/95 border-[#dde8d8]",
    selected: "font-bold text-[#134030]",
    idle: "font-medium text-[#4a6358] hover:bg-[#e8f0e3] hover:text-[#134030]",
    pill: "bg-[#dcebd3]",
    contact: "bg-[#217a4b]",
    menuBtn: "border-[#dde8d8] bg-white text-[#134030] hover:bg-[#e8f0e3]",
    drawer: "border-[#dde8d8] bg-[#f6f9f4]",
    drawerSelected: "bg-[#dcebd3] font-bold text-[#134030]",
    logo: {
      href: "/localgrocer/",
      src: "/assets/localgrocer/brand-badge.png",
      alt: "Local Grocer",
      w: 330,
      h: 90,
    },
  },
  firstshow: {
    header: "bg-[#191816]/95 border-[#2c2a26]",
    selected: "font-bold text-[#191816]",
    idle: "font-medium text-[#a9b2a9] hover:bg-[#262421] hover:text-white",
    pill: "bg-[#4ade5a]",
    contact: "bg-[#4ade5a] !text-[#191816]",
    menuBtn: "border-[#2c2a26] bg-[#24221f] text-white hover:bg-[#2f2c28]",
    drawer: "border-[#2c2a26] bg-[#191816]",
    drawerSelected: "bg-[#4ade5a] font-bold text-[#191816]",
    logo: {
      href: "/firstshow/",
      src: "/assets/firstshow-logo.png",
      alt: "First Show",
      w: 161,
      h: 48,
    },
  },
  healthease: {
    header: "bg-[#f4f7fc]/95 border-[#dbe4f3]",
    selected: "font-bold text-[#172554]",
    idle: "font-medium text-[#475569] hover:bg-[#e6eefb] hover:text-[#172554]",
    pill: "bg-[#dbeafe]",
    contact: "bg-[#3f6ac2]",
    menuBtn: "border-[#dbe4f3] bg-white text-[#172554] hover:bg-[#e6eefb]",
    drawer: "border-[#dbe4f3] bg-[#f4f7fc]",
    drawerSelected: "bg-[#dbeafe] font-bold text-[#172554]",
    logo: {
      href: "/healthease/",
      src: "/assets/healthease-logo.png",
      alt: "HealthEase",
      w: 171,
      h: 48,
    },
  },
  format: {
    header: "bg-[#0a0a0b]/90 border-white/10",
    selected: "font-bold text-[#0a0a0b]",
    idle: "font-medium text-[#a1a1aa] hover:bg-white/10 hover:text-white",
    pill: "bg-white",
    contact: "bg-white !text-[#0a0a0b]",
    menuBtn: "border-white/15 bg-[#121215] text-white hover:bg-white/10",
    drawer: "border-white/10 bg-[#0a0a0b]",
    drawerSelected: "bg-white font-bold text-[#0a0a0b]",
    logo: {
      href: "/format/",
      src: "/assets/format-logo.png",
      alt: "Format",
      w: 85,
      h: 12,
    },
  },
  eatin: {
    header: "bg-[#FAF7EE]/95 border-black/10",
    selected: "font-bold text-[#151823]",
    idle: "font-medium text-[#475569] hover:bg-black/5 hover:text-[#151823]",
    pill: "bg-[#e59a2e]",
    contact: "bg-[#e59a2e] !text-[#151823]",
    menuBtn: "border-black/15 bg-[#FAF7EE] text-[#151823] hover:bg-black/5",
    drawer: "border-black/10 bg-[#FAF7EE]",
    drawerSelected: "bg-[#e59a2e] font-bold text-[#151823]",
    logo: {
      href: "/eatin/",
      src: "/assets/eatin-logo-light.png",
      alt: "EatIn",
      w: 100,
      h: 48,
    },
  },
} as const;

type Props = {
  /** Which nav pill is highlighted. */
  active?: NavKey;
  /** "" when rendered on the home page (in-page anchors); "/" on other pages. */
  base?: "" | "/";
  /** "flex" / "localgrocer" / "firstshow" / "healthease" / "format" restyle the bar in that project's palette and swap in its logo. */
  theme?: "portfolio" | "flex" | "localgrocer" | "firstshow" | "healthease" | "format" | "eatin";
};

const SCROLL_BAR_GRADIENTS: Record<NonNullable<Props["theme"]>, string> = {
  portfolio: "#c89b54",
  flex: "linear-gradient(90deg, #145aaf 0%, #38bdf8 55%, #282828 100%)",
  localgrocer: "linear-gradient(90deg, #134030 0%, #217a4b 55%, #91be44 100%)",
  firstshow: "linear-gradient(90deg, #16a34a 0%, #4ade5a 60%, #bbf7d0 100%)",
  healthease: "linear-gradient(90deg, #172554 0%, #3f6ac2 55%, #38bdf8 100%)",
  format: "linear-gradient(90deg, #ff6b1a 0%, #facc15 65%, #ffffff 100%)",
  eatin: "linear-gradient(90deg, #f3ecdc 0%, #e59a2e 60%, #b45309 100%)",
};

function keyFromHash(hash: string, fallback: NavKey): NavKey {
  const match = [...NAV_ITEMS, ...MORE_PROJECTS].find((item) => item.hash === hash);
  return match ? match.key : fallback;
}

/** Site-wide navigation, shared by the home page and the project pages. */
export default function SiteNav({ active = "home", base = "", theme = "portfolio" }: Props) {
  const brand = theme === "portfolio" ? null : BRAND_THEMES[theme];
  const [selected, setSelected] = useState<NavKey>(() =>
    base === "" && typeof window !== "undefined"
      ? keyFromHash(window.location.hash, active)
      : active,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scrollBarScale = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelected(active);
  }, [active]);

  useEffect(() => {
    if (base !== "") return;
    const onHashChange = () => {
      setSelected(keyFromHash(window.location.hash, active));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [active, base]);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  const getHref = (item: NavItem) => {
    if (item.href) return item.href;
    if (item.key === "flex") return "/flex/";
    if (item.key === "local-grocer") return "/localgrocer/";
    if (item.key === "first-show") return "/firstshow/";
    if (item.key === "home") return `${base}${base ? "" : "#top"}`;
    return `${base}${item.hash ?? ""}`;
  };

  const projectLinkClass = (isSelected: boolean) =>
    `block rounded-xl px-3 py-2.5 text-[14px] leading-[18px] transition-colors ${
      isSelected
        ? brand
          ? brand.drawerSelected
          : "bg-[#f4f1ea]/10 font-medium text-[#c89b54]"
        : brand
          ? brand.idle
          : "font-normal text-[#9e978c] hover:bg-[#f4f1ea]/6 hover:text-[#f4f1ea]"
    }`;

  return (
    <>
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: scrollBarScale,
        originX: 0,
        background: SCROLL_BAR_GRADIENTS[theme],
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]"
    />
    <header
      ref={headerRef}
      className={`sticky top-0 z-30 w-full backdrop-blur-sm border-b ${
        brand ? `site-nav-bg ${brand.header}` : "site-nav-bg bg-[#0e0d0b]/95 border-[#f4f1ea]/12"
      }`}
      data-node-id="2:19"
      data-name="Navigation"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-[80px] py-[12px] sm:py-[15px]">
        {brand ? (
          <a
            href={brand.logo.href}
            onClick={() => {
              setMenuOpen(false);
              setMoreOpen(false);
            }}
            className="flex items-center shrink-0"
            aria-label={brand.logo.alt}
            data-name="Project brand"
          >
            <img
              src={brand.logo.src}
              alt={brand.logo.alt}
              width={brand.logo.w}
              height={brand.logo.h}
              draggable={false}
              className={`block w-auto select-none ${
                theme === "format" ? "h-[16px] sm:h-[24px]" : "h-[34px] sm:h-[40px]"
              }`}
            />
          </a>
        ) : (
          <a
            href={`${base}${base ? "" : "#top"}`}
            onClick={() => {
              if (base === "") setSelected("home");
              setMenuOpen(false);
              setMoreOpen(false);
            }}
            className="group flex items-center gap-[10px] sm:gap-[12px] shrink-0"
            data-node-id="7:93"
            data-name="Personal brand"
          >
            <span
              aria-hidden="true"
              className="flex size-[28px] sm:size-[30px] shrink-0 items-center justify-center rounded-[7px] border border-white/20 bg-white/[0.04] transition-colors duration-200 group-hover:border-white/40 group-hover:bg-white/[0.08]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6.5 5.5V18.5"
                  stroke="#f8f7fc"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path
                  d="M11.5 5.5V18.5"
                  stroke="#f8f7fc"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path
                  d="M18.2 5.5L12 12L18.2 18.5"
                  stroke="#f8f7fc"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                <circle cx="19.5" cy="18.2" r="1.4" fill="#c89b54" />
              </svg>
            </span>
            <p
              className="font-medium leading-[22px] sm:leading-[24px] text-[#f4f1ea] text-[15px] sm:text-[17px] tracking-[-0.01em] whitespace-nowrap"
              data-node-id="16:2"
            >
              Indrajeet Kumar
            </p>
          </a>
        )}

        <nav
          className="hidden lg:flex items-center gap-[8px]"
          data-node-id="2:16"
          data-name="Project navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isSelected = selected === item.key;

            return (
              <a
                key={item.key}
                href={getHref(item)}
                onClick={() => {
                  if (item.key !== "flex") {
                    setSelected(item.key);
                  }
                  setMoreOpen(false);
                }}
                aria-current={isSelected ? "page" : undefined}
                className={`relative flex items-center justify-center px-[16px] py-[10px] rounded-none leading-[20px] text-[14px] whitespace-nowrap transition-colors ${
                  isSelected
                    ? brand
                      ? brand.selected
                      : "font-medium text-[#f4f1ea]"
                    : brand
                      ? brand.idle
                      : "font-normal text-[#9e978c] hover:text-[#f4f1ea]"
                }`}
                data-node-id={item.nodeId}
              >
                {isSelected && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-1 h-px ${brand ? brand.pill : "bg-[#c89b54]"}`}
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`relative flex items-center gap-1.5 justify-center px-[16px] py-[10px] rounded-none leading-[20px] text-[14px] whitespace-nowrap transition-colors ${
                MORE_PROJECTS.some((item) => item.key === selected)
                  ? brand
                    ? brand.selected
                    : "font-medium text-[#f4f1ea]"
                  : brand
                    ? brand.idle
                    : "font-normal text-[#9e978c] hover:text-[#f4f1ea]"
              }`}
            >
              {MORE_PROJECTS.some((item) => item.key === selected) && (
                <motion.span
                  layoutId="nav-pill"
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-1 h-px ${brand ? brand.pill : "bg-[#c89b54]"}`}
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              )}
              <span className="relative z-10">More</span>
              <svg
                className={`relative z-10 size-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  role="group"
                  aria-label="More projects"
                  className={`absolute right-0 top-[calc(100%+10px)] z-40 min-w-[190px] rounded-none border p-2 ${
                    brand ? brand.drawer : "border-[#f4f1ea]/15 bg-[#141210]"
                  }`}
                >
                  {MORE_PROJECTS.map((item) => {
                    const isSelected = selected === item.key;
                    return (
                      <a
                        key={item.key}
                        href={getHref(item)}
                        onClick={() => {
                          setSelected(item.key);
                          setMoreOpen(false);
                          setMenuOpen(false);
                        }}
                        aria-current={isSelected ? "page" : undefined}
                        className={projectLinkClass(isSelected)}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={() => {
              setMenuOpen(false);
              setMoreOpen(false);
            }}
            className={`relative flex items-center justify-center px-4 sm:px-[24px] py-[9px] sm:py-[10px] shrink-0 overflow-hidden transition-colors duration-200 ${
              brand
                ? "rounded-[100px]"
                : "rounded-none bg-[#f4f1ea] hover:bg-[#c89b54]"
            }`}
            data-node-id="2:22"
            data-name="Contact"
          >
            {brand && (
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[100px]">
              <motion.div
                className="absolute inset-0 rounded-[100px]"
                style={{
                  backgroundImage:
                    theme === "flex"
                      ? "linear-gradient(110deg, #18181b, #3f3f46, #52525b, #27272a, #18181b)"
                      : theme === "localgrocer"
                        ? "linear-gradient(110deg, #134030, #217a4b, #91be44, #217a4b, #134030)"
                        : theme === "firstshow"
                          ? "linear-gradient(110deg, #22c55e, #4ade5a, #5eead4, #4ade5a, #22c55e)"
                          : theme === "healthease"
                            ? "linear-gradient(110deg, #1e3a8a, #3f6ac2, #38bdf8, #3f6ac2, #1e3a8a)"
                            : "linear-gradient(110deg, #5c32a6, #7c3aed, #a855f7, #06b6d4, #5c32a6)",
                  backgroundSize: "200% 200%",
                }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
              />
            </div>
            )}
            <p className={`relative z-10 font-medium leading-[20px] text-[14px] whitespace-nowrap ${brand ? "text-white" : "text-[#0e0d0b]"}`}>
              Contact
            </p>
          </a>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setMoreOpen(false);
            }}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`flex lg:hidden size-[38px] items-center justify-center rounded-none border transition-colors ${
              brand
                ? brand.menuBtn
                : "border-[#f4f1ea]/20 bg-[#141210] text-[#f4f1ea] hover:bg-[#f4f1ea]/10"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5H15M3 9H15M3 13H15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className={`overflow-hidden border-t lg:hidden ${
              `site-nav-bg ${brand ? brand.drawer : "border-[#2a223d] bg-[#161224]"}`
            }`}
          >
            <div className="flex flex-wrap gap-2 px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isSelected = selected === item.key;

                return (
                  <a
                    key={item.key}
                    href={getHref(item)}
                    onClick={() => {
                      if (item.key !== "flex") {
                        setSelected(item.key);
                      }
                      setMoreOpen(false);
                      setMenuOpen(false);
                    }}
                    aria-current={isSelected ? "page" : undefined}
                    className={`rounded-[100px] px-[14px] py-[9px] text-[14px] leading-[18px] transition-colors ${
                      isSelected
                        ? brand
                          ? brand.drawerSelected
                          : "bg-[#241c38] font-bold text-[#c084fc]"
                        : brand
                          ? brand.idle
                          : "font-medium text-[#b8b0cc] hover:bg-[#1e1830] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              {MORE_PROJECTS.map((item) => {
                const isSelected = selected === item.key;
                return (
                  <a
                    key={item.key}
                    href={getHref(item)}
                    onClick={() => {
                      setSelected(item.key);
                      setMoreOpen(false);
                      setMenuOpen(false);
                    }}
                    aria-current={isSelected ? "page" : undefined}
                    className={`rounded-[100px] px-[14px] py-[9px] text-[14px] leading-[18px] transition-colors ${
                      isSelected
                        ? brand
                          ? brand.drawerSelected
                          : "bg-[#241c38] font-bold text-[#c084fc]"
                        : brand
                          ? brand.idle
                          : "font-medium text-[#b8b0cc] hover:bg-[#1e1830] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    <AskAboutWork theme={theme} />
    </>
  );
}
