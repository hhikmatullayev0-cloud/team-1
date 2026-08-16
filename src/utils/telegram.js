import { TELEGRAM } from '../config'

export const sendTelegramMessage = async (text) => {
  if (!TELEGRAM.BOT_TOKEN || !TELEGRAM.CHAT_ID) {
    console.warn(
      '[Telegram] Bot token yoki chat id kiritilmagan. src/config.js ni sozlang.',
    )
    return false
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${TELEGRAM.BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM.CHAT_ID,
          text,
          parse_mode: 'HTML',
        }),
      },
    )
    return res.ok
  } catch (err) {
    console.warn('[Telegram] Xabar yuborilmadi:', err)
    return false
  }
}
