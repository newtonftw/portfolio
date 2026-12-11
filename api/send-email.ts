type ApiReq = {
  method?: string;
  body?: { name?: string; email?: string; subject?: string; message?: string } | string;
};

type ApiRes = {
  status: (code: number) => { json: (data: unknown) => void };
};

const TO_EMAIL = "indrajeet.kumar06092003@gmail.com";

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "RESEND_API_KEY is not configured in Vercel environment variables.",
    });
  }

  const parsedBody =
    typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body ?? {};
  const name = typeof parsedBody.name === "string" ? parsedBody.name.trim() : "";
  const email = typeof parsedBody.email === "string" ? parsedBody.email.trim() : "";
  const subject = typeof parsedBody.subject === "string" ? parsedBody.subject.trim() : "";
  const message = typeof parsedBody.message === "string" ? parsedBody.message.trim() : "";

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in your name, email, and message." });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Toki Moki <onboarding@resend.dev>",
        to: [TO_EMAIL],
        reply_to: email,
        subject: subject || `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: `Email failed: ${errText}` });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: "Failed to send email." });
  }
}
