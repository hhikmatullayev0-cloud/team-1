import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowRight,
  User,
  Phone,
} from 'lucide-react'
import useStore from '../../store/useStore'
import { specialties } from '../../data/mockData'
import { sendTelegramMessage } from '../../utils/telegram'

const nextDay = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

const BookingWidget = () => {
  const { t, i18n } = useTranslation()
  const doctors = useStore((s) => s.doctors)
  const user = useStore((s) => s.user)
  const addAppointment = useStore((s) => s.addAppointment)
  const showToast = useStore((s) => s.showToast)

  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [service, setService] = useState('cardiologist')
  const [doctor, setDoctor] = useState('any')
  const [date, setDate] = useState(nextDay())
  const [time, setTime] = useState('10:30')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const steps = [1, 2, 3, 4]

  const selectedDoctor =
    doctor === 'any'
      ? t('site.booking.anyDoctor')
      : doctors.find((d) => String(d.id) === String(doctor))?.name ?? ''

  const submit = async () => {
    if (!name.trim() || !phone.trim()) return
    setSubmitting(true)

    const msg = [
      '🩺 <b>YANGI QABUL</b>',
      `👤 Bemor: ${name}`,
      `📞 Tel: ${phone}`,
      `🏥 Yo'nalish: ${t(`specialties.${service}`)}`,
      `👨‍⚕️ Shifokor: ${selectedDoctor}`,
      `📅 Sana: ${date}`,
      `⏰ Vaqt: ${time}`,
      `💬 Til: ${i18n.language.toUpperCase()}`,
    ].join('\n')

    await sendTelegramMessage(msg)
    addAppointment({
      patient: user?.name ?? name,
      doctor: selectedDoctor,
      date,
      time,
      type: 'consultation',
      status: 'pending',
    })
    setSubmitting(false)
    setDone(true)
    showToast(t('site.booking.telegramSent'))
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-8 text-center backdrop-blur-md">
        <CheckCircle2 className="mx-auto size-14 text-emerald-400" />
        <h3 className="mt-4 font-display text-xl font-bold">
          {t('site.booking.success')}
        </h3>
        <p className="mt-2 text-sm text-white/60">
          {t('site.booking.successDesc')}
        </p>
        <button
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-transform hover:scale-[1.03]"
          onClick={() => setDone(false)}
        >
          {t('site.booking.again')}
        </button>
      </div>
    )
  }

  return (
    <div className="animate-pulse-glow rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold">
          {t('site.booking.title')}
        </h3>
        <span className="flex items-center gap-1 text-xs text-white/50">
          <MapPin className="size-3.5" />
          {t('site.booking.location')}
        </span>
      </div>

      {/* Steps */}
      <div className="mt-4 flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                s === 1
                  ? 'bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white'
                  : 'bg-white/10 text-white/50'
              }`}
            >
              {s}
            </div>
            {i < steps.length - 1 && <div className="h-px flex-1 bg-white/15" />}
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">
              {t('common.name')}
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('register.namePlaceholder')}
                className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-violet-400"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">
              {t('common.phone')}
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-violet-400"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/60">
            {t('site.booking.service')}
          </label>
          <select
            className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-violet-400"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {specialties.map((s) => (
              <option key={s} value={s} className="bg-[#141a33]">
                {t(`specialties.${s}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/60">
            {t('site.booking.doctor')}
          </label>
          <select
            className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-violet-400"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          >
            <option value="any" className="bg-[#141a33]">
              {t('site.booking.anyDoctor')}
            </option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id} className="bg-[#141a33]">
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">
              {t('site.booking.date')}
            </label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-colors focus:border-violet-400"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">
              {t('site.booking.time')}
            </label>
            <div className="relative">
              <Clock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-colors focus:border-violet-400"
              />
            </div>
          </div>
        </div>

        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-semibold shadow-[0_0_24px_rgba(139,92,246,0.4)] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
          onClick={submit}
          disabled={submitting || !name.trim() || !phone.trim()}
        >
          {submitting ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <>
              {t('site.booking.continue')}
              <ArrowRight className="size-4" />
            </>
          )}
        </button>

        <p className="pt-1 text-center text-xs text-white/50">
          <Link to="/login" className="text-violet-300 hover:text-violet-200">
            {t('site.booking.login')}
          </Link>
        </p>
      </div>
    </div>
  )
}

export default BookingWidget
