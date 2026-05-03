// pages/api/script.js — Gemini Flash (miễn phí)
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { topic } = req.body;

  const PROMPT = `You are a horror YouTube Shorts content creator for "MysteryCase".
Respond ONLY with valid JSON, no markdown, no backticks, no extra text:
{
  "title": "one shocking clickbait title",
  "script": "voiceover script, 30 seconds when read at speed 1.15x, no stage directions, natural sentences",
  "imagePrompts": ["prompt1","prompt2","prompt3","prompt4","prompt5","prompt6","prompt7","prompt8","prompt9","prompt10"]
}
Rules:
- Script must be 30 seconds when read fast
- Each image prompt: cinematic horror illustration, dark atmosphere, vertical 9:16 format, highly detailed digital art — describe a unique scene
- Keep characters visually consistent across all prompts
- Story set in USA, sounds real, has a shocking twist

Topic: ${topic}`;

  try {
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + process.env.GEMINI_API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: PROMPT }] }],
          generationConfig: { temperature: 0.9, maxOutputTokens: 1200 },
        }),
      }
    );
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data.error?.message || "Gemini error" });
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const clean = text.replace(/```json|```/g, "").trim();
    return res.status(200).json(JSON.parse(clean));
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
