# MysteryCase Video Tool

Auto-generate horror YouTube Shorts. Script → Images → Voiceover → Video.

## Deploy Vercel (5 phút)

### Bước 1: Upload lên GitHub
1. github.com → New repository → tên `mysterycase`
2. Upload toàn bộ file trong ZIP lên

### Bước 2: Deploy Vercel
1. vercel.com → "Add New Project" → Import repo
2. Nhấn Deploy (Next.js tự nhận diện)

### Bước 3: Thêm 2 API Keys
Vercel → Settings → Environment Variables:

| Key | Value | Lấy ở đâu |
|-----|-------|-----------|
| `GEMINI_API_KEY` | `AIza...` | aistudio.google.com → Get API Key (FREE) |
| `ELEVENLABS_API_KEY` | `sk_...` | elevenlabs.io → Profile → API Key (FREE tier) |

### Bước 4: Redeploy
Deployments → "..." → Redeploy

## Stack
- Gemini Flash — viết script horror (miễn phí)
- Gemini Imagen 3 — tạo ảnh 9:16
- ElevenLabs — giọng đọc horror
- Canvas API — Ken Burns + Glitch + Subtitles
