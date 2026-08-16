# MediCare — Klinika veb-platformasi (To'liq tavsif / Prompt)

Bu hujjat MediCare sayti nima qilishi va qanday vazifalarni bajarishini to'liq tavsiflaydi.
Uni loyiha hujjati sifatida yoki AI'ga loyihani tushuntirish uchun prompt sifatida ishlatish mumkin.

---

## 1. Loyiha nima?

**MediCare** — shifokorlar va klinikalar uchun to'liq veb-platforma. Sayt **uch qismdan** iborat:

| Qism | Kim uchun | Yo'nalish |
|------|-----------|-----------|
| 🌐 **Ochiq sayt** | Hammaga (login talab qilinmaydi) | `/`, `/xizmatlar`, `/shifokorlar`, `/kontakt` |
| 🔐 **Admin panel** | Klinika administratori | `/panel` |
| 🏥 **Bemor kabineti** | Ro'yxatdan o'tgan bemorlar | `/kabinet` |

Platforma zamonaviy, qorong'i-binafsha (Lumina uslubidagi) dizaynda bo'lib, bemorlar
qabulga yozilishi, shifokorlar bilan tanishishi, onlayn konsultatsiya olishi va shaxsiy
qabullarini boshqarishi mumkin. Administrator esa klinika faoliyatini (shifokorlar,
bemorlar, qabullar, statistika) to'liq boshqaradi.

---

## 2. Foydalanuvchi rollari

1. **Mehmon (kirilmagan foydalanuvchi)** — ochiq sahifalarni ko'radi, qabulga yoziladi, ro'yxatdan o'tadi.
2. **Bemor (patient)** — ro'yxatdan o'tgan foydalanuvchi; shaxsiy kabineti bor.
3. **Administrator (admin)** — klinika boshqaruvchisi; to'liq panelga ega.

**Demo hisob (admin):** `admin@medicare.uz` / `admin123`

---

## 3. Sahifalar ro'yxati

### 🌐 Ochiq sayt
| Sahifa | Yo'nalish | Vazifasi |
|--------|-----------|----------|
| **Bosh sahifa** | `/` | Hero + qabul yozilish widgeti, statistika (28,500+ bemor va h.k.), bo'limlar, shifokorlar, telemeditsina, simptom tekshiruvchi, ilova bo'limi |
| **Xizmatlar** | `/xizmatlar` | 8 ta bo'lim kartasi (kardiolog, nevrolog, jarroh, pediatr...) |
| **Shifokorlar** | `/shifokorlar` | Barcha shifokorlar (rasm, ixtisoslik, tajriba, reyting, holat) |
| **Kontakt** | `/kontakt` | Aloqa formasi + manzil/telefon/email (nusxalash tugmalari bilan) |

### 🔐 Admin panel (`/panel`)
| Sahifa | Vazifasi |
|--------|----------|
| **Bosh sahifa** | Statistika kartalari, daromad/qabullar grafiklari, so'nggi qabullar |
| **Shifokorlar** | Shifokorlarni qo'shish/tahrirlash, holatini o'zgartirish |
| **Bemorlar** | Bemorlarni qo'shish/tahrirlash/o'chirish, filtrlash |
| **Qabullar** | Qabullarni boshqarish, holatini o'zgartirish, yangi qabul |
| **Sozlamalar** | Profil tahrirlash, hisob ma'lumotlari, mavzu, til |

### 🏥 Bemor kabineti (`/kabinet`)
| Sahifa | Vazifasi |
|--------|----------|
| **Bosh sahifa** | "Xush kelibsiz", statistika, keyingi qabul, so'nggi qabullar |
| **Qabullarim** | Shaxsiy qabullar ro'yxati, bekor qilish |
| **Sozlamalar** | Profil va hisob sozlamalari |

---

## 4. Asosiy funksiyalar

### 🔐 Autentifikatsiya
- **Login** (`/login`) — admin ham, oddiy bemor ham kiradi
- **Aqlli qayta yo'naltirish** — akkaunt topilmasa, avtomatik `/register` ga o'tadi (email oldindan to'ldirilgan)
- **Registratsiya** (`/register`) — ism, email, telefon, parol; muvaffaqiyatdan keyin avtomatik kirish
- **Rolga qarab yo'naltirish** — admin → `/panel`, bemor → `/kabinet`
- **Sessiya** — `localStorage`da saqlanadi, sahifa yangilansa ham qoladi
- **Himoya** — `/panel` faqat admin, `/kabinet` faqat bemor; login'siz kirsangiz `/login` ga qaytaradi

### 📅 Qabul yozilish (Booking)
- Bosh sahifadagi widget: ism, telefon, yo'nalish, shifokor, sana, vaqt
- Yozilgan qabul **Telegram botga** yuboriladi (agar token sozlangan bo'lsa)
- Tizimga kirgan bemor uchun qabul avtomatik **kabinetga** qo'shiladi

### 🤖 AI yordamchi
- Har bir sahifada pastki o'ngda suzuvchi tugma
- 3 tilda (uz/ru/en) savollarga javob beradi: qabul, shifokorlar, ish vaqti, manzil, narx, shoshilinch yordam
- Kalit so'zlarga asoslangan (rule-based) javoblar

### 📱 Telegram bot
- **Sayt integratsiyasi:** yangi qabul → `🩺 YANGI QABUL`, registratsiya → `🆕 YANGI FOYDALANUVCHI` (bot token/chat_id `src/config.js` da)
- **Interaktiv rejim (`npm run bot`):** @Usvdhshvsgsbot da to'liq menyu boti
  - `/start` → tugmalar bilan bosh menyu
  - 🩺 Qabulga yozilish: yo'nalish → shifokor → sana → vaqt → telefon → tasdiqlash
  - 👨‍⚕️ Shifokorlar, 🏥 Xizmatlar, 🕗 Ish vaqti, 📍 Manzil, 📞 Kontakt tugmalari
  - Tasdiqlangan qabul klinika chatiga ham yuboriladi
- Footer'da bot havolasi (`t.me/...`)

### 🎨 Dizayn
- **Dark/Light mavzu** — har sahifada toggle, tanlov saqlanadi
- **3 til** — o'zbek, rus, ingliz (butun interfeys tarjima qilingan)
- **Animatsiyalar** — hero kaskad, skroll-reveal, sonlar count-up, suzuvchi orblar, shimmer matn, tugma shine, navbar skroll effekti
- **EKG puls chizig'i** — login/register va sahifa sarlavhalarida imzo element
- **Haqiqiy rasmlar** — shifokor/bemor portretlari (pravatar), login fon (Unsplash)

### 🗂️ Boshqa
- Nusxalash (copy) tugmalari — telefon, email, demo hisob
- Toast bildirishnomalar
- Barcha tugmalar ishlaydi (booking, forma, AI, app do'konlari, video qo'ng'iroq)

---

## 5. Texnologiyalar

| Texnologiya | Vazifasi |
|-------------|----------|
| **React 19 + Vite 8** | Frontend framework |
| **Tailwind CSS 4 + daisyUI 5** | Styling va UI komponentlar |
| **zustand** | Global holat (foydalanuvchilar, qabullar, mavzu, toast, AI) |
| **react-router 7** | Yo'nalishlar |
| **i18next / react-i18next** | 3 tilda tarjima |
| **react-hook-form + zod** | Formalar va validatsiya |
| **recharts** | Grafiklar (daromad, qabullar) |
| **lucide-react** | Ikonkalar |
| **Telegram Bot API** | Qabul/registratsiya bildirishnomalari |

---

## 6. Ishga tushirish

```bash
npm install        # bog'liqliklarni o'rnatish
npm run dev        # ishlab chiqish rejimi (http://localhost:5173)
npm run build      # production build
npm run lint       # oxlint tekshiruvi
```

---

## 7. Sozlash

### Telegram bot (ixtiyoriy)
`src/config.js` faylida:
```js
export const TELEGRAM = {
  BOT_TOKEN: '8949943908:AAE4Dcex0R1Q2JagcW6A8kszymiEyINtsDg', // @BotFather
  CHAT_ID: '',          // @userinfobot dan olingan id
  BOT_USERNAME: 'Usvdhshvsgsbot',
}
```

### Mavzu va til
- Mavzu: `src/store/useStore.js` (light/dark, localStorage'da)
- Til: `src/i18n.js` + `src/locales/{uz,ru,en}.js`

---

## 8. Ma'lumotlar qayerda saqlanadi?

Hozircha **localStorage** (backend yo'q):
- `medicare_users` — ro'yxatdan o'tgan foydalanuvchilar
- `user` — joriy sessiya
- `theme` — mavzu tanlovi
- `lang` — til tanlovi
- Qabullar/shifokorlar/bemorlar — xotirada (zustand), yangilashda boshlang'ich holatga qaytadi

**Kelajakda:** real bazaga (Supabase/Firebase/PostgreSQL) ulash uchun `src/store/useStore.js`
dagi action'lar API chaqiruvlariga almashtiriladi.
