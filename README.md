# 🏥 MediCare — Klinika veb-platformasi

Shifokorlar va klinikalar uchun to'liq veb-platforma: ochiq sayt, admin panel, bemor kabineti va interaktiv Telegram bot.

## 📄 To'liq hujjat

Loyihaning batafsil tavsifi va barcha funksiyalari **`PROMPT.md`** faylida.

## ✨ Asosiy qismlar

| Qism | Yo'nalish | Kim uchun |
|------|-----------|-----------|
| 🌐 Ochiq sayt | `/`, `/xizmatlar`, `/shifokorlar`, `/kontakt` | Hammaga |
| 🔐 Admin panel | `/panel` | Administrator |
| 🏥 Bemor kabineti | `/kabinet` | Ro'yxatdan o'tgan bemorlar |

**Funksiyalar:** login/registratsiya (auto-register), qabul yozilish (Telegram bildirishnoma), AI yordamchi (3 til), dark/light mavzu, 3 til (uz/ru/en), animatsiyalar.

**Demo hisob (admin):** `admin@medicare.uz` / `admin123`

## 🚀 Ishga tushirish

```bash
npm install
cp .env.example .env   # Telegram ma'lumotlaringizni kiriting (agar yo'q bo'lsa)
npm run dev            # sayt (http://localhost:5173)
npm run bot            # interaktiv Telegram bot (alohida terminalda)
```

## 🔐 Telegram sozlamalari (env)

Token va chat id endi **muhit o'zgaruvchilari** orqali beriladi (`src/config.js` o'rniga):

```env
VITE_TELEGRAM_BOT_TOKEN=123456789:AAH...
VITE_TELEGRAM_CHAT_ID=123456789
VITE_TELEGRAM_BOT_USERNAME=sizning_botingiz
```

- **Local:** `.env` faylida (gitignore qilingan)
- **Vercel:** Project → Settings → Environment Variables
- Bot (`server/bot.js`) ham shu o'zgaruvchilarni o'qiydi (`VITE_` yoki `TELEGRAM_` prefiks bilan)

## ▲ Vercel'ga deploy

1. Loyihani GitHub'ga push qiling
2. [vercel.com/new](https://vercel.com/new) → GitHub repo'ni import qiling
3. **Settings → Environment Variables** ga qo'shing:
   - `VITE_TELEGRAM_BOT_TOKEN`
   - `VITE_TELEGRAM_CHAT_ID`
   - `VITE_TELEGRAM_BOT_USERNAME`
4. Deploy — Vercel avtomatik `npm run build` qiladi va `dist/` ni chiqaradi (`vercel.json` SPA routing'ni hal qiladi)

> ⚠️ Vercel **statik hosting** — sayt to'liq ishlaydi (qabul yozilish Telegram'ga boradi), lekin interaktiv bot (`npm run bot`) doimiy jarayon talab qiladi, shuning uchun u alohida mashinada (yoki local) ishlaydi.

## 🤖 Telegram bot

Interaktiv menyu bot (qabul yozish jarayoni, shifokorlar, xizmatlar).

> ⚠️ `src/config.js` va `.env` gitignore qilingan (token sir bo'lib qoladi). `src/config.example.js` — namuna.

## 🛠 Texnologiyalar

React 19 · Vite 8 · Tailwind CSS 4 · daisyUI 5 · zustand · react-router 7 · i18next · react-hook-form · zod · recharts · Telegram Bot API

Ma'lumotlar hozircha localStorage'da saqlanadi (backend yo'q).
