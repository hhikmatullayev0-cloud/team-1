import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Send,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import CopyButton from '../../components/CopyButton'
import Reveal from '../../components/Reveal'

const Contact = () => {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  const info = [
    { key: 'address', icon: MapPin, value: t('site.contact.addressVal') },
    { key: 'hours', icon: Clock, value: t('site.contact.hoursVal') },
    { key: 'emergency', icon: Phone, value: t('site.contact.emergencyVal') },
    { key: 'email', icon: Mail, value: 'info@medicare.uz' },
  ]

  return (
    <div>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0d1330] to-[#0b1020] py-16 lg:py-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center lg:px-8">
          <span
            className="fade-up inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-200"
            style={{ animationDelay: '0ms' }}
          >
            <Sparkles className="size-3.5" />
            {t('site.nav.contact')}
          </span>
          <h1
            className="fade-up mt-5 font-display text-4xl font-bold lg:text-5xl"
            style={{ animationDelay: '120ms' }}
          >
            {t('site.contact.title')}
          </h1>
          <p
            className="fade-up mx-auto mt-4 max-w-xl text-white/60"
            style={{ animationDelay: '240ms' }}
          >
            {t('site.contact.subtitle')}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          {/* Info cards */}
          <Reveal>
          <div className="space-y-4">
            {info.map((c) => (
              <div
                key={c.key}
                className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white">
                  <c.icon className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t(`site.contact.${c.key}`)}
                  </p>
                  <p className="truncate font-medium text-slate-800">{c.value}</p>
                </div>
                {(c.key === 'phone' || c.key === 'email') && (
                  <CopyButton
                    text={c.value}
                    className="shrink-0 text-violet-600 hover:text-violet-700"
                  />
                )}
              </div>
            ))}
          </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm lg:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="size-16 text-emerald-500" />
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                  {t('site.contact.sent')}
                </h3>
                <button
                  className="mt-6 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-2.5 text-sm font-semibold text-white"
                  onClick={() => setSent(false)}
                >
                  {t('site.contact.send')} +
                </button>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      {t('site.contact.name')}
                    </label>
                    <input
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet-400 focus:bg-white"
                      placeholder={t('site.contact.name')}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      {t('site.contact.email')}
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet-400 focus:bg-white"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      {t('site.contact.phone')}
                    </label>
                    <input
                      type="tel"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet-400 focus:bg-white"
                      placeholder="+998 90 123 45 67"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      {t('site.contact.subject')}
                    </label>
                    <input
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet-400 focus:bg-white"
                      placeholder={t('site.contact.subject')}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {t('site.contact.message')}
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet-400 focus:bg-white"
                    placeholder={t('site.contact.message')}
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-transform hover:scale-[1.01]"
                >
                  <Send className="size-4" />
                  {t('site.contact.send')}
                </button>
              </form>
            )}
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Contact
