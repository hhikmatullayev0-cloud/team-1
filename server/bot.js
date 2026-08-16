// MediCare interaktiv Telegram boti
// Ishga tushirish: npm run bot
import fs from 'node:fs'
import {
  doctors,
  specialtyLabels,
  services,
  timeOptions,
  dateOptions,
} from './doctors.js'

// Token va chat id — muhit o'zgaruvchilari orqali (Vercel/Railway/.env)
const TOKEN =
  process.env.VITE_TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || ''
const CLINIC_CHAT =
  process.env.VITE_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || ''
const API = `https://api.telegram.org/bot${TOKEN}`

// Chat holati: chatId -> { step, specialty, doctor, date, time, phone }
const state = new Map()

const kb = (rows) => ({ inline_keyboard: rows })
const btn = (text, data) => ({ text, callback_data: data })

const fmtDate = (d) => d.toISOString().slice(0, 10)
const addDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return fmtDate(d)
}

const call = async (method, payload) => {
  try {
    const res = await fetch(`${API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return await res.json()
  } catch (err) {
    console.error(`[bot] ${method} xato:`, err.message)
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Telegram cheklovi: chat action har 5 soniyada 1 marta
const sendAction = async (chatId) => {
  await call('sendChatAction', { chat_id: chatId, action: 'typing' })
}

// Yangi xabar: avval "yozmoqda..." holati, keyin xabar
const send = async (chatId, text, markup) => {
  await sendAction(chatId)
  await sleep(600)
  return call('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    ...(markup ? { reply_markup: markup } : {}),
  })
}

// Telegram'ning jonli animatsiyasi: zar / to'p va h.k.
const sendDice = (chatId, emoji = '🎲') =>
  call('sendDice', { chat_id: chatId, emoji })

const edit = (chatId, messageId, text, markup) =>
  call('editMessageText', {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: 'HTML',
    ...(markup ? { reply_markup: markup } : {}),
  })

const answerCb = (callbackQueryId, text) =>
  call('answerCallbackQuery', { callback_query_id: callbackQueryId, text })

/* ------------------------- Menular ------------------------- */

const mainMenu = () =>
  kb([
    [btn('🩺 Qabulga yozilish', 'book')],
    [btn('👨‍⚕️ Shifokorlar', 'doctors'), btn('🏥 Xizmatlar', 'services')],
    [btn('🕗 Ish vaqti', 'hours'), btn('📍 Manzil', 'location')],
    [btn('📞 Kontakt', 'contact')],
  ])

const WELCOME = `
🏥 <b>MediCare Klinikasi</b>

Assalomu alaykum! 👋
Men MediCare interaktiv yordamchisiman.
Qabulga yozilishingiz, shifokorlar va xizmatlar haqida ma'lumot olishingiz mumkin.

Quyidagi menyudan tanlang:`

const showMainMenu = async (chatId, messageId) => {
  state.delete(chatId)
  if (messageId) return edit(chatId, messageId, WELCOME, mainMenu())
  return send(chatId, WELCOME, mainMenu())
}

/* ------------------------- Qabul jarayoni ------------------------- */

const showSpecialties = async (chatId, messageId) => {
  const rows = []
  const keys = Object.keys(specialtyLabels)
  for (let i = 0; i < keys.length; i += 2) {
    rows.push([
      btn(specialtyLabels[keys[i]], `spec:${keys[i]}`),
      keys[i + 1] ? btn(specialtyLabels[keys[i + 1]], `spec:${keys[i + 1]}`) : null,
    ].filter(Boolean))
  }
  rows.push([btn('🏠 Bosh menyu', 'menu')])
  const text = '🩺 <b>Qabulga yozilish</b>\n\nQaysi yo‘nalish bo‘yicha yozilmoqchisiz?'
  if (messageId) return edit(chatId, messageId, text, kb(rows))
  return send(chatId, text, kb(rows))
}

const showDoctors = async (chatId, messageId, specialty) => {
  const list = specialty
    ? doctors.filter((d) => d.specialty === specialty)
    : doctors
  const rows = list.map((d) => [btn(`${d.name} — ${specialtyLabels[d.specialty]}`, `doc:${d.id}`)])
  if (!specialty) {
    rows.push([btn('🏠 Bosh menyu', 'menu')])
  } else {
    rows.push([btn('⬅️ Orqaga', 'book'), btn('🏠 Bosh menyu', 'menu')])
  }
  const text = `👨‍⚕️ <b>Shifokorni tanlang:</b>\n\n${specialty ? specialtyLabels[specialty] : ''}`.trim()
  if (messageId) return edit(chatId, messageId, text, kb(rows))
  return send(chatId, text, kb(rows))
}

const showDates = async (chatId, messageId) => {
  const rows = dateOptions.map((o) => [btn(`📅 ${o.label} (${addDays(o.days)})`, `date:${o.days}`)])
  rows.push([btn('⬅️ Orqaga', 'book'), btn('🏠 Bosh menyu', 'menu')])
  const text = '📅 <b>Qaysi sanaga?</b>'
  if (messageId) return edit(chatId, messageId, text, kb(rows))
  return send(chatId, text, kb(rows))
}

const showTimes = async (chatId, messageId) => {
  const rows = []
  for (let i = 0; i < timeOptions.length; i += 2) {
    rows.push([
      btn(`⏰ ${timeOptions[i]}`, `time:${timeOptions[i]}`),
      timeOptions[i + 1] ? btn(`⏰ ${timeOptions[i + 1]}`, `time:${timeOptions[i + 1]}`) : null,
    ].filter(Boolean))
  }
  rows.push([btn('⬅️ Orqaga', 'book'), btn('🏠 Bosh menyu', 'menu')])
  const text = '⏰ <b>Qaysi vaqtga?</b>'
  if (messageId) return edit(chatId, messageId, text, kb(rows))
  return send(chatId, text, kb(rows))
}

const askPhone = async (chatId, messageId) => {
  const text = '📱 <b>Telefon raqamingizni yozing:</b>\n\nMasalan: +998 90 123 45 67'
  const rows = kb([[btn('🏠 Bosh menyu', 'menu')]])
  if (messageId) return edit(chatId, messageId, text, rows)
  return send(chatId, text, rows)
}

const showConfirm = async (chatId, messageId, s) => {
  const doctor = doctors.find((d) => d.id === s.doctor)
  const text = [
    '📋 <b>Qabul ma’lumotlari:</b>',
    '',
    `🏥 Yo‘nalish: ${specialtyLabels[s.specialty]}`,
    `👨‍⚕️ Shifokor: ${doctor ? doctor.name : '—'}`,
    `📅 Sana: ${s.date}`,
    `⏰ Vaqt: ${s.time}`,
    `📱 Telefon: ${s.phone || '—'}`,
    '',
    'Tasdiqlaysizmi?',
  ].join('\n')
  const rows = kb([
    [btn('✅ Tasdiqlash', 'confirm'), btn('❌ Bekor qilish', 'cancel')],
    [btn('🏠 Bosh menyu', 'menu')],
  ])
  if (messageId) return edit(chatId, messageId, text, rows)
  return send(chatId, text, rows)
}

const finishBooking = async (chatId, messageId, s) => {
  const doctor = doctors.find((d) => d.id === s.doctor)
  const summary = [
    '🩺 <b>YANGI QABUL</b>',
    `🏥 Yo‘nalish: ${specialtyLabels[s.specialty]}`,
    `👨‍⚕️ Shifokor: ${doctor ? doctor.name : '—'}`,
    `📅 Sana: ${s.date}`,
    `⏰ Vaqt: ${s.time}`,
    `📱 Telefon: ${s.phone}`,
    `💬 Til: UZ`,
  ].join('\n')

  // Klinika chatiga bildirishnoma
  if (CLINIC_CHAT) await send(CLINIC_CHAT, summary)

  // Foydalanuvchiga tasdiqlash
  const doneText = [
    '✅ <b>Qabul muvaffaqiyatli yozildi!</b>',
    '',
    `🏥 ${specialtyLabels[s.specialty]}`,
    `👨‍⚕️ ${doctor ? doctor.name : '—'}`,
    `📅 ${s.date} — ${s.time}`,
    '',
    'Tez orada operatorimiz siz bilan bog‘lanadi. Salomat bo‘ling! 💚',
  ].join('\n')
  state.delete(chatId)
  await edit(chatId, messageId, doneText, kb([[btn('🏠 Bosh menyu', 'menu')]]))

  // Jonli animatsiya: zar tashlash (aylanib tushadi)
  await sendAction(chatId)
  await sleep(700)
  await sendDice(chatId, '🎲')
  await sleep(2200)
  await sendAction(chatId)
  await send(chatId, '🍀 Omad tilaymiz! Tez orada operatorimiz siz bilan bog‘lanadi.', kb([[btn('🏠 Bosh menyu', 'menu')]]))
}

/* ------------------------- Handlerlar ------------------------- */

const onCallback = async (q) => {
  const chatId = q.message.chat.id
  const messageId = q.message.message_id
  const data = q.data
  const st = state.get(chatId) || {}

  await answerCb(q.id, '')

  if (data === 'menu') return showMainMenu(chatId, messageId)
  if (data === 'book') return showSpecialties(chatId, messageId)
  if (data === 'doctors') return showDoctors(chatId, messageId)
  if (data === 'services') {
    const text = `🏥 <b>Xizmatlarimiz:</b>\n\n${services.map((s) => `• ${s}`).join('\n')}\n\nBatafsil: medicare.uz/xizmatlar`
    return edit(chatId, messageId, text, kb([[btn('🏠 Bosh menyu', 'menu')]]))
  }
  if (data === 'hours') {
    return edit(chatId, messageId, '🕗 <b>Ish vaqti:</b>\n\nDu–Shan 8:00 – 20:00\nShoshilinch holatlarda 24/7', kb([[btn('🏠 Bosh menyu', 'menu')]]))
  }
  if (data === 'location') {
    return edit(chatId, messageId, '📍 <b>Manzil:</b>\n\nAmir Temur ko‘chasi 107, Toshkent', kb([[btn('🏠 Bosh menyu', 'menu')]]))
  }
  if (data === 'contact') {
    return edit(chatId, messageId, '📞 <b>Kontakt:</b>\n\n☎️ +998 71 200 00 00\n✉️ info@medicare.uz\n🤖 @Usvdhshvsgsbot', kb([[btn('🏠 Bosh menyu', 'menu')]]))
  }

  if (data.startsWith('spec:')) {
    const specialty = data.slice(5)
    state.set(chatId, { ...st, step: 'doctor', specialty })
    return showDoctors(chatId, messageId, specialty)
  }
  if (data.startsWith('doc:')) {
    const doctor = Number(data.slice(4))
    state.set(chatId, { ...st, step: 'date', doctor })
    return showDates(chatId, messageId)
  }
  if (data.startsWith('date:')) {
    const date = addDays(Number(data.slice(5)))
    state.set(chatId, { ...st, step: 'time', date })
    return showTimes(chatId, messageId)
  }
  if (data.startsWith('time:')) {
    const time = data.slice(5)
    state.set(chatId, { ...st, step: 'phone', time })
    return askPhone(chatId, messageId)
  }
  if (data === 'confirm') {
    if (st.specialty && st.doctor && st.date && st.time && st.phone) {
      return finishBooking(chatId, messageId, st)
    }
    return showMainMenu(chatId, messageId)
  }
  if (data === 'cancel') return showMainMenu(chatId, messageId)
}

const onMessage = async (msg) => {
  const chatId = msg.chat.id
  const text = (msg.text || '').trim()
  const st = state.get(chatId) || {}

  if (text === '/start') return showMainMenu(chatId)

  // Telefon qadamida matn kutamiz
  if (st.step === 'phone' && /^\+?[\d\s-]{7,}$/.test(text)) {
    state.set(chatId, { ...st, phone: text })
    return showConfirm(chatId, null, state.get(chatId))
  }

  // Boshqa matn -> menyuga yo'naltirish
  return send(
    chatId,
    'Iltimos, quyidagi tugmalardan foydalaning 👇',
    mainMenu(),
  )
}

/* ------------------------- Polling ------------------------- */

const OFFSET_FILE = new URL('./.offset', import.meta.url)

let offset = 0
try {
  offset = Number(fs.readFileSync(OFFSET_FILE, 'utf8')) || 0
} catch {
  offset = 0
}

const saveOffset = () => {
  try {
    fs.writeFileSync(OFFSET_FILE, String(offset))
  } catch {
    /* e'tiborsiz */
  }
}

const poll = async () => {
  try {
    const res = await fetch(`${API}/getUpdates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offset, timeout: 30 }),
    })
    const data = await res.json()
    if (!data.ok) {
      console.error('[bot] getUpdates:', data.description)
      return setTimeout(poll, 3000)
    }
    for (const u of data.result || []) {
      offset = u.update_id + 1
      if (u.message) await onMessage(u.message)
      if (u.callback_query) await onCallback(u.callback_query)
    }
    if (data.result?.length) saveOffset()
  } catch (err) {
    console.error('[bot] polling xato:', err.message)
  }
  setTimeout(poll, 1000)
}

if (!TOKEN) {
  console.error(
    '⚠️ Bot token topilmadi. .env faylida VITE_TELEGRAM_BOT_TOKEN ni kiriting\n' +
      '   yoki Vercel/Railway Environment Variables da sozlang.',
  )
} else {
  console.log('🤖 MediCare bot ishga tushdi... @Usvdhshvsgsbot')
  console.log('   To‘xtatish: Ctrl+C')
  poll()
}
