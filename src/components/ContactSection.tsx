import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";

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
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    setSent(false);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to send email.");
      } else {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Could not reach the email service.");
    } finally {
      setSending(false);
    }
  }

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
          href="mailto:indrajeet.kumar06092003@gmail.com"
          className={`inline-flex items-center gap-2 rounded-[100px] px-5 py-3 text-[15px] font-bold transition-transform hover:scale-[1.02] ${t.emailBtn}`}
        >
          Email
        </a>
        <button
          type="button"
          onClick={() => setPhoneRevealed((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-[100px] border border-white/25 bg-white/10 px-5 py-3 text-[15px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          {phoneRevealed ? "+91 7251005033" : "Phone"}
        </button>
        <button
          type="button"
          onClick={() => {
            setModalOpen(true);
            setSent(false);
            setError(null);
          }}
          className={`inline-flex items-center gap-2 rounded-[100px] border px-5 py-3 text-[15px] font-bold backdrop-blur-sm transition-colors ${t.tokiBtn}`}
        >
          Email with Toki Moki
        </button>
      </div>

      {/* Toki Moki Email Pop-up */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-[24px] border border-white/20 bg-[#080810]/90 p-5 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/65">
                    Toki Moki · Direct Mail
                  </p>
                  <h3 className="text-[18px] font-bold text-white">
                    Send an email to Indrajeet
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close email pop-up"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSend} className="mt-4 flex flex-col gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
                />
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell Indrajeet about your project..."
                  className="resize-none rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className={`mt-1 rounded-full px-5 py-2.5 text-[14px] font-bold transition-opacity hover:opacity-90 disabled:opacity-50 ${t.emailBtn}`}
                >
                  {sending ? "Sending..." : "Send Email"}
                </button>
              </form>

              {error && (
                <p className="mt-3 rounded-xl border border-red-400/30 bg-red-500/15 px-3 py-2 text-[13px] text-red-200">
                  {error}
                </p>
              )}
              {sent && (
                <p className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[13px] text-emerald-200">
                  Email sent to Indrajeet!
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
