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
npm run dev        # sayt (http://localhost:5173)
npm run bot        # interaktiv Telegram bot (alohida terminalda)
```

## 🤖 Telegram bot

Interaktiv menyu bot (qabul yozish jarayoni, shifokorlar, xizmatlar).

Sozlash: `src/config.js` (namuna: `src/config.example.js`):

```js
export const TELEGRAM = {
  BOT_TOKEN: '',   // @BotFather dan
  CHAT_ID: '',     // @userinfobot dan
  BOT_USERNAME: '',
}
```

> ⚠️ `src/config.js` gitignore qilingan (token sir bo'lib qoladi).

## 🛠 Texnologiyalar

React 19 · Vite 8 · Tailwind CSS 4 · daisyUI 5 · zustand · react-router 7 · i18next · react-hook-form · zod · recharts · Telegram Bot API

Ma'lumotlar hozircha localStorage'da saqlanadi (backend yo'q).
