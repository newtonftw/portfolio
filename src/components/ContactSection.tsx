export type ContactTheme = "portfolio" | "flex" | "localgrocer" | "firstshow";

const CONTACT_THEMES: Record<
  ContactTheme,
  {
    bg: string;
    border?: string;
    eyebrow: string;
    subtitle: string;
    divider: string;
    emailBtn: string;
    tokiBtn: string;
  }
> = {
  portfolio: {
    bg: "linear-gradient(145.48deg, rgb(36, 23, 56) 0%, rgb(76, 39, 133) 100%)",
    eyebrow: "text-[#e4d4ff]",
    subtitle: "text-[#f0e5ff]",
    divider: "bg-[#bea7e861]",
    emailBtn: "bg-white text-[#241738]",
    tokiBtn: "border-[#c084fc]/50 bg-[#5c32a6]/60 text-white shadow-[0_0_20px_rgba(192,132,252,0.3)] hover:bg-[#5c32a6]/85",
  },
  flex: {
    bg: "linear-gradient(145.48deg, #18181b 0%, #282828 100%)",
    eyebrow: "text-[#d4d4d8]",
    subtitle: "text-[#a1a1aa]",
    divider: "bg-white/15",
    emailBtn: "bg-white text-[#18181b]",
    tokiBtn: "border-white/25 bg-[#3f3f46]/70 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)] hover:bg-[#3f3f46]",
  },
  localgrocer: {
    bg: "linear-gradient(145.48deg, #134030 0%, #217a4b 100%)",
    eyebrow: "text-[#bef264]",
    subtitle: "text-[#dcfce7]",
    divider: "bg-[#bef264]/30",
    emailBtn: "bg-white text-[#134030]",
    tokiBtn: "border-[#91be44]/50 bg-[#134030]/75 text-white shadow-[0_0_20px_rgba(145,190,68,0.28)] hover:bg-[#134030]",
  },
  firstshow: {
    bg: "linear-gradient(145.48deg, #121210 0%, #1f261e 100%)",
    border: "border border-[#4ade5a]/25",
    eyebrow: "text-[#4ade5a]",
    subtitle: "text-[#a9b2a9]",
    divider: "bg-[#4ade5a]/20",
    emailBtn: "bg-[#4ade5a] text-[#191816]",
    tokiBtn: "border-[#4ade5a]/45 bg-[#22c55e]/20 text-white shadow-[0_0_20px_rgba(74,222,90,0.25)] hover:bg-[#22c55e]/35",
  },
};

export default function ContactSection({ theme = "portfolio" }: { theme?: ContactTheme }) {
  const t = CONTACT_THEMES[theme];

  return (
    <section
      id="contact"
      className={`flex flex-col justify-between gap-6 sm:gap-8 rounded-[22px] sm:rounded-[28px] p-6 sm:p-12 lg:px-[48px] lg:pt-[42px] lg:pb-[38px] ${t.border ?? ""}`}
      data-node-id="14:4"
      style={{ backgroundImage: t.bg }}
    >
      <div className="flex flex-col gap-[10px]">
        <p className={`font-bold leading-[18px] text-[13px] tracking-[1.65px] ${t.eyebrow}`}>
          03 / CONTACT
        </p>
        <h2 className="font-bold leading-[1.1] lg:leading-[75px] text-[34px] sm:text-5xl lg:text-[68px] text-white tracking-[-1.5px] lg:tracking-[-3.6px]">
          Let’s work together.
        </h2>
        <p className={`font-normal leading-[1.45] lg:leading-[32px] text-base sm:text-[23px] ${t.subtitle}`}>
          Have a project in mind? I’d love to hear what you’re building.
        </p>
      </div>
      <div className={`h-px w-full ${t.divider}`} />
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="mailto:hello@indrajeetkumar.com"
          className={`inline-flex items-center gap-2 rounded-[100px] px-5 py-3 text-[15px] font-bold transition-transform hover:scale-[1.02] ${t.emailBtn}`}
        >
          Email
        </a>
        <a
          href="tel:+910000000000"
          className="inline-flex items-center gap-2 rounded-[100px] border border-white/25 bg-white/10 px-5 py-3 text-[15px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          Phone
        </a>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("open-toki-moki"))}
          className={`inline-flex items-center gap-2 rounded-[100px] border px-5 py-3 text-[15px] font-bold backdrop-blur-sm transition-colors ${t.tokiBtn}`}
        >
          Email with Toki Moki
        </button>
      </div>
    </section>
  );
}
