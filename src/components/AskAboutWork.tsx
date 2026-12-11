import { useState, type FormEvent } from "react";

export default function AskAboutWork() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as { answer?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setAnswer(data.answer ?? "");
      }
    } catch {
      setError("Could not connect to the AI assistant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-8 lg:px-[80px]">
      <div className="rounded-[24px] border border-[#e2dbee] bg-white/85 p-6 shadow-[0_14px_30px_-14px_rgba(32,24,45,0.12)] backdrop-blur-sm sm:p-8">
        <div className="flex flex-col gap-2">
          <p className="text-[12px] font-bold uppercase tracking-[1.65px] text-[#5c32a6]">
            AI Assistant
          </p>
          <h2 className="text-2xl font-bold tracking-[-0.8px] text-[#20182d] sm:text-3xl">
            Ask about my work
          </h2>
          <p className="text-[15px] leading-[22px] text-[#6d667b]">
            Ask anything about Flex, Local Grocer, First Show, HealthEase, my
            process, or Format.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. What did you design in Flex?"
            className="flex-1 rounded-[100px] border border-[#e2dbee] bg-white px-5 py-3 text-[15px] text-[#20182d] placeholder:text-[#9a93a8] focus:border-[#5c32a6] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="rounded-[100px] bg-[#5c32a6] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#4a268a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Ask"}
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-[14px] text-red-700">
            {error}
          </p>
        )}

        {answer && (
          <div className="mt-4 rounded-2xl border border-[#e2dbee] bg-[#faf8fd] px-5 py-4 text-[15px] leading-[24px] text-[#20182d] whitespace-pre-wrap">
            {answer}
          </div>
        )}
      </div>
    </section>
  );
}
