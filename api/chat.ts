const PORTFOLIO_NOTES = `
You are a helpful portfolio assistant for Newton (Format).
Answer visitor questions ONLY using the facts below. If something is not covered in these notes, say you don't have that detail and suggest reaching out via the Contact section. Do not invent or guess details.

ABOUT NEWTON & FORMAT:
- Newton is a Product & UI/UX Designer and front-end developer.
- Format is Newton's personal design & product brand, focused on clear, thoughtful digital products, interactive craft, and end-to-end execution from research and flows to production code.

PROCESS:
- Research & problem framing: identifying user pain points and core workflows.
- User flows & Information Architecture (IA): mapping primary and returning user journeys and organizing navigation.
- Design system & UI: building consistent typography, color tokens, and components in Figma.
- Prototyping & development: bringing designs to life with interactive motion, custom cursors, and responsive web code.

PROJECTS:
1. Flex (01 / 04 — SaaS Dashboard)
   - Role: Website development, Product & UI/UX Design.
   - Summary: A SaaS automation and AI workflow dashboard designed to help small teams build, schedule, and monitor workflows and track AI costs.
   - Key highlights: Main & returning user flows, Information Architecture (separating monitoring from building, global date range, persistent "Create workflow" CTA), full Design System, and interactive case study.

2. Local Grocer (02 / 04 — Grocery)
   - Summary: A grocery delivery shopping app built around browsing and finding everyday staples.
   - Key highlights: Visual case study presented across edge-to-edge slides covering branding, browsing, and shopping flows.

3. First Show (03 / 04 — Entertainment)
   - Summary: A moviegoing app for discovering films, comparing showtimes, and booking tickets.
   - Key highlights: Dark cinema-inspired aesthetic (#191816 with #4ade5a accents) and a custom liquid-glass cursor.

4. HealthEase (04 / 04 — Healthcare)
   - Summary: A healthcare product concept focused on accessible, calm patient experiences.
`.trim();

type ApiReq = {
  method?: string;
  body?: { question?: string } | string;
};

type ApiRes = {
  status: (code: number) => { json: (data: unknown) => void };
};

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "GEMINI_API_KEY is not configured in Vercel environment variables.",
    });
  }

  const parsedBody =
    typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body ?? {};
  const question = typeof parsedBody.question === "string" ? parsedBody.question.trim() : "";

  if (!question) {
    return res.status(400).json({ error: "Please enter a question." });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: PORTFOLIO_NOTES }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: question }],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: `AI request failed: ${errText}` });
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const answer =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I couldn't find an answer in the portfolio notes.";

    return res.status(200).json({ answer });
  } catch {
    return res.status(500).json({ error: "Failed to reach the AI service." });
  }
}
