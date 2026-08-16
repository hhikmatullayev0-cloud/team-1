// Telegram bot sozlamalari — ENDI env o'zgaruvchilari orqali!
// Local: .env faylida quyidagilarni kiriting (VITE_ prefiks bilan):
//
//   VITE_TELEGRAM_BOT_TOKEN=123456789:AAH...   // @BotFather -> /newbot -> token
//   VITE_TELEGRAM_CHAT_ID=123456789            // @userinfobot -> id
//   VITE_TELEGRAM_BOT_USERNAME=sizning_botingiz
//
// Vercel: Project -> Settings -> Environment Variables
// Railway: service -> Variables

export const TELEGRAM = {
  BOT_TOKEN: import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '',
  CHAT_ID: import.meta.env.VITE_TELEGRAM_CHAT_ID || '',
  BOT_USERNAME: import.meta.env.VITE_TELEGRAM_BOT_USERNAME || '',
}

export const telegramLink = `https://t.me/${TELEGRAM.BOT_USERNAME}`
