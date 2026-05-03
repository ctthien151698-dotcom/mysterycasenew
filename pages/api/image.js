// pages/api/image.js
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { prompt } = req.body;

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instances: [{ prompt: `cinematic horror illustration, dark atmosphere, vertical 9:16, highly detailed digital art, ${prompt}` }],
          parameters: { sampleCount: 1, aspectRatio: "9:16" },
        }),
      }
    );
    const data = await r.json();
    if (!r.ok || !data.predictions?.[0]?.bytesBase64Encoded) {
      return res.status(500).json({ error: data.error?.message || "Imagen failed" });
    }
    return res.status(200).json({ base64: data.predictions[0].bytesBase64Encoded });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
