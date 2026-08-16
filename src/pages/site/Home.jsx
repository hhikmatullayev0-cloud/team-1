import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Sparkles,
  FileText,
  ShieldCheck,
  Clock,
  HeartPulse,
  CalendarCheck,
  Star,
  ArrowRight,
  Video,
  Mic,
  PhoneOff,
  Apple,
  Play,
  Calendar,
  MapPin,
  User,
  ChevronRight,
  Stethoscope,
  Activity,
  Bell,
  MessageCircle,
} from 'lucide-react'
import useStore from '../../store/useStore'
import EcgLine from '../../components/EcgLine'
import Reveal from '../../components/Reveal'
import CountUp from '../../components/CountUp'
import BookingWidget from '../../components/site/BookingWidget'
import DeptCard from '../../components/site/DeptCard'
import { specialties } from '../../data/mockData'

const featureIcons = {
  f1: Sparkles,
  f2: FileText,
  f3: ShieldCheck,
  f4: Clock,
}

const stats = [
  { num: { value: 28500, suffix: '+' }, key: 'patients', icon: HeartPulse },
  { num: { value: 120, suffix: '+' }, key: 'specialists', icon: ShieldCheck },
  { num: { value: 98.7, decimals: 1, suffix: '%' }, key: 'satisfaction', icon: CalendarCheck },
  { static: '24/7', key: 'support', icon: Clock },
  { num: { value: 4.9, decimals: 1, suffix: '/5' }, key: 'rating', icon: Star },
]

const symptomSteps = [
  { key: 's1', icon: FileText },
  { key: 's2', icon: Activity },
  { key: 's3', icon: Stethoscope },
]

const appFeatures = [
  { key: 'q1', icon: Calendar },
  { key: 'q2', icon: FileText },
  { key: 'q3', icon: MessageCircle },
  { key: 'q4', icon: Bell },
]

// Decorative QR pattern with finder squares in three corners
const qrCells = Array.from({ length: 225 }, (_, i) => {
  const x = i % 15
  const y = Math.floor(i / 15)
  const finder = (x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9)
  if (finder) return true
  return (x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0
})

const Home = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const doctors = useStore((s) => s.doctors)
  const openAssistant = useStore((s) => s.openAssistant)
  const showToast = useStore((s) => s.showToast)

  useEffect(() => {
    if (location.hash === '#book') {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location])

  const featuredDoctors = doctors.slice(0, 4)
  const heroDoctor = doctors[1] ?? doctors[0]

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0d1330] via-[#0b1020] to-[#0b1020]">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl" />
        <div
          className="animate-float-slow pointer-events-none absolute right-[10%] top-24 size-44 rounded-full bg-fuchsia-500/20 blur-3xl"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="animate-float-slow pointer-events-none absolute bottom-24 left-[6%] size-56 rounded-full bg-violet-500/20 blur-3xl"
          style={{ animationDelay: '3s' }}
        />
        <div className="pointer-events-none absolute right-0 top-1/3 size-72 rounded-full bg-fuchsia-600/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 lg:grid-cols-[1.05fr_0.85fr_1fr] lg:px-8 lg:py-20">
          {/* Left: copy */}
          <div>
            <span
              className="fade-up inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-200"
              style={{ animationDelay: '0ms' }}
            >
              <Sparkles className="size-3.5" />
              {t('site.hero.badge')}
            </span>

            <h1
              className="fade-up mt-6 font-display text-4xl font-bold leading-[1.1] lg:text-5xl"
              style={{ animationDelay: '120ms' }}
            >
              {t('site.hero.title1')}
              <br />
              <span className="text-shimmer bg-gradient-to-r from-violet-400 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent">
                {t('site.hero.title2')}
              </span>
            </h1>

            <p
              className="fade-up mt-5 max-w-md text-base leading-relaxed text-white/60"
              style={{ animationDelay: '240ms' }}
            >
              {t('site.hero.desc')}
            </p>

            {/* Features */}
            <div
              className="fade-up mt-6 flex flex-wrap gap-x-5 gap-y-2"
              style={{ animationDelay: '360ms' }}
            >
              {['f1', 'f2', 'f3', 'f4'].map((f) => {
                const Icon = featureIcons[f]
                return (
                  <span
                    key={f}
                    className="flex items-center gap-1.5 text-sm text-white/70"
                  >
                    <Icon className="size-4 text-violet-400" />
                    {t(`site.hero.${f}`)}
                  </span>
                )
              })}
            </div>

            {/* CTAs */}
            <div
              className="fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '480ms' }}
            >
              <a
                href="#book"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold shadow-[0_0_28px_rgba(139,92,246,0.45)] transition-transform hover:scale-[1.03]"
              >
                {t('site.hero.cta1')}
                <ArrowRight className="size-4" />
              </a>
              <Link
                to="/xizmatlar"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {t('site.hero.cta2')}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Center: holographic visual */}
          <div
            className="fade-up relative hidden items-center justify-center lg:flex"
            style={{ animationDelay: '200ms' }}
          >
            <div className="absolute size-72 rounded-full border border-violet-500/30" />
            <div className="absolute size-88 rounded-full border border-violet-400/20" />
            <div className="absolute size-[26rem] rounded-full border border-violet-300/10" />
            <div className="absolute size-80 rounded-full bg-violet-600/25 blur-3xl" />

            <div className="relative">
              <img
                src={heroDoctor?.photo}
                alt={heroDoctor?.name}
                className="size-72 rounded-full object-cover ring-4 ring-violet-500/40 shadow-[0_0_60px_rgba(139,92,246,0.5)]"
              />
              <div className="absolute -left-14 top-6 flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur-md">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                98.7%
              </div>
              <div className="absolute -right-16 top-20 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur-md">
                24/7
              </div>
              <div className="absolute -left-10 bottom-10 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur-md">
                AI
              </div>
            </div>

            <EcgLine
              className="absolute -bottom-4 h-8 w-44 text-violet-300/60"
              animated
            />
          </div>

          {/* Right: booking widget */}
          <div
            id="book"
            className="fade-up scroll-mt-24"
            style={{ animationDelay: '320ms' }}
          >
            <BookingWidget />
          </div>
        </div>

        {/* ============ STATS BAR ============ */}
        <div className="relative border-t border-white/10 bg-[#0a0e1d]/80">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:grid-cols-3 lg:grid-cols-5 lg:px-8">
            {stats.map((s, i) => (
              <div
                key={s.key}
                className={`flex flex-col items-center gap-2 text-center ${
                  i > 0 ? 'lg:border-l lg:border-white/10' : ''
                }`}
              >
                <s.icon className="size-6 text-violet-400" />
                <p className="font-display text-2xl font-bold">
                  {s.static ?? <CountUp {...s.num} />}
                </p>
                <p className="text-xs text-white/50">
                  {t(`site.stats.${s.key}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DEPARTMENTS ============ */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600">
                  {t('site.depts.label')}
                </p>
                <h2 className="mt-2 max-w-md font-display text-3xl font-bold text-slate-900 lg:text-4xl">
                  {t('site.depts.title')}
                </h2>
              </div>
              <Link
                to="/xizmatlar"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700"
              >
                {t('site.depts.explore')}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {specialties.slice(0, 6).map((s) => (
                <DeptCard key={s} specialty={s} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ DOCTORS ============ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600">
                  {t('site.docs.label')}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 lg:text-4xl">
                  {t('site.docs.title')}
                </h2>
              </div>
              <Link
                to="/shifokorlar"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700"
              >
                {t('site.docs.viewAll')}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[repeat(4,minmax(0,1fr))_360px]">
            {featuredDoctors.map((d, i) => (
              <Reveal key={d.id} delay={i * 90}>
              <div className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <img
                  src={d.photo}
                  alt={d.name}
                  loading="lazy"
                  className="scale-img h-72 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {d.name}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {t(`specialties.${d.specialty}`)}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-slate-400">
                      {d.experience}+ {t('site.docs.experience')}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <Star className="size-4 fill-amber-400 text-amber-400" />
                      {d.rating.toFixed(1)}
                      <span className="font-normal text-slate-400">
                        ({d.patients} {t('site.docs.reviews')})
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              </Reveal>
            ))}

            {/* Promo box */}
            <Reveal delay={360}>
            <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-7 text-white shadow-[0_0_40px_rgba(139,92,246,0.35)]">
              <div>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
                  <User className="size-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold leading-snug">
                  {t('site.docs.promoTitle1')}
                  <br />
                  {t('site.docs.promoTitle2')}
                </h3>
                <p className="mt-3 text-sm text-white/80">
                  {t('site.docs.promoSub')}
                </p>
              </div>
              <Link
                to="/shifokorlar"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/25"
              >
                {t('site.docs.meetTeam')}
                <ArrowRight className="size-4" />
              </Link>
            </div>
            </Reveal>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ============ TELEMEDICINE ============ */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#131a3d] via-[#181244] to-[#2a1257] p-8 lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-violet-600/20 blur-3xl" />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              {/* Left */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-300">
                  {t('site.tele.label')}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">
                  {t('site.tele.title')}
                </h2>
                <p className="mt-4 max-w-md text-white/60">
                  {t('site.tele.desc')}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {['f1', 'f2', 'f3', 'f4'].map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                    >
                      <Video className="size-4 shrink-0 text-fuchsia-300" />
                      {t(`site.tele.${f}`)}
                    </div>
                  ))}
                </div>

                <a
                  href="#book"
                  className="btn-shine mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-6 py-3 text-sm font-semibold shadow-[0_0_28px_rgba(217,70,239,0.4)] transition-transform hover:scale-[1.03]"
                >
                  <Video className="size-4" />
                  {t('site.tele.cta')}
                </a>
              </div>

              {/* Right: video call + upcoming */}
              <div className="space-y-5">
                {/* Video call mockup */}
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0d1330]">
                  <img
                    src={heroDoctor?.photo}
                    alt={heroDoctor?.name}
                    className="h-72 w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium backdrop-blur">
                    <span className="animate-blink mr-1.5 inline-block size-2 rounded-full bg-red-500" />
                    {t('site.tele.inCall')}
                  </div>
                  <div className="absolute right-4 top-4 size-20 overflow-hidden rounded-xl border-2 border-white/40">
                    <img
                      src={doctors[0]?.photo}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/50 px-3 py-2 backdrop-blur">
                    <Mic className="size-4 text-white/80" />
                    <Video className="size-4 text-white/80" />
                    <PhoneOff className="size-4 text-red-400" />
                  </div>
                </div>

                {/* Upcoming appointment */}
                <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    {t('site.tele.upcoming')}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src={heroDoctor?.photo}
                      alt={heroDoctor?.name}
                      className="size-12 rounded-full object-cover ring-2 ring-fuchsia-400/50"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        {heroDoctor?.name}
                      </p>
                      <p className="truncate text-xs text-white/50">
                        {heroDoctor
                          ? t(`specialties.${heroDoctor.specialty}`)
                          : ''}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
                    <Calendar className="size-4 text-fuchsia-300" />
                    May 21, 2026 — 10:30 AM
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      onClick={() => showToast(t('site.contact.joinToast'))}
                      className="flex-1 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 py-2.5 text-sm font-semibold shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-transform hover:scale-[1.02]"
                    >
                      {t('site.tele.join')} <ArrowRight className="ml-1 inline size-4" />
                    </button>
                    <button
                      onClick={() => showToast(t('site.tele.cancelToast'))}
                      className="text-xs text-white/50 hover:text-white/80"
                    >
                      {t('site.tele.cancel')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SYMPTOM CHECKER ============ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600">
            {t('site.symptom.label')}
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl font-display text-3xl font-bold text-slate-900 lg:text-4xl">
            {t('site.symptom.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            {t('site.symptom.desc')}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {symptomSteps.map((s, i) => (
              <div key={s.key} className="relative rounded-3xl border border-slate-100 bg-slate-50 p-6">
                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white">
                  <s.icon className="size-6" />
                </div>
                <p className="mt-4 font-display font-bold text-slate-900">
                  {i + 1}. {t(`site.symptom.${s.key}`)}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {t(`site.symptom.${s.key}d`)}
                </p>
                {i < 2 && (
                  <ChevronRight className="absolute -right-4 top-1/2 hidden size-5 -translate-y-1/2 text-slate-300 sm:block" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              onClick={() => openAssistant()}
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.4)] transition-transform hover:scale-[1.03]"
            >
              {t('site.symptom.start')}
              <ArrowRight className="size-4" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-slate-400">
              <Clock className="size-4" />
              {t('site.symptom.takes')}
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ============ APP DOWNLOAD ============ */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr_1fr] lg:px-8">
          {/* Phone mockup */}
          <Reveal>
          <div className="flex justify-center">
            <div className="relative w-64 rounded-[2.5rem] border-4 border-slate-800 bg-white p-3 shadow-2xl">
              <div className="absolute left-1/2 top-2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-slate-800" />
              <div className="overflow-hidden rounded-[2rem] bg-gradient-to-b from-violet-50 to-white p-4 pt-6">
                <div className="flex items-center gap-2">
                  <img
                    src={heroDoctor?.photo}
                    alt=""
                    className="size-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {t('site.app.title')}
                    </p>
                    <p className="text-[9px] text-slate-400">
                      {t('site.tele.upcoming')}
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 rounded-xl bg-white p-2 shadow-sm"
                    >
                      <img
                        src={doctors[i % doctors.length]?.photo}
                        alt=""
                        className="size-7 rounded-full object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] font-semibold text-slate-700">
                          {doctors[i % doctors.length]?.name}
                        </p>
                        <p className="text-[8px] text-slate-400">
                          {t(`specialties.${doctors[i % doctors.length]?.specialty}`)}
                        </p>
                      </div>
                      <span className="size-2 rounded-full bg-emerald-500" />
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 p-2 text-center text-[9px] font-bold text-white">
                  98.7% {t('site.stats.satisfaction')}
                </div>
              </div>
            </div>
          </div>
          </Reveal>

          {/* Promo */}
          <Reveal delay={120}>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600">
              {t('site.app.label')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 lg:text-4xl">
              {t('site.app.title')}
            </h2>
            <p className="mt-4 max-w-md text-slate-500">{t('site.app.desc')}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => showToast(t('site.contact.comingSoon'))}
                className="flex items-center gap-2.5 rounded-2xl bg-slate-900 px-5 py-3 text-white transition-transform hover:scale-[1.03]"
              >
                <Apple className="size-6" />
                <span className="text-left leading-tight">
                  <span className="block text-[9px] text-white/60">
                    {t('site.app.download')}
                  </span>
                  <span className="block text-sm font-semibold">
                    App Store
                  </span>
                </span>
              </button>
              <button
                onClick={() => showToast(t('site.contact.comingSoon'))}
                className="flex items-center gap-2.5 rounded-2xl bg-slate-900 px-5 py-3 text-white transition-transform hover:scale-[1.03]"
              >
                <Play className="size-5" />
                <span className="text-left leading-tight">
                  <span className="block text-[9px] text-white/60">
                    {t('site.app.download')}
                  </span>
                  <span className="block text-sm font-semibold">
                    Google Play
                  </span>
                </span>
              </button>
            </div>
          </div>
          </Reveal>

          {/* Quick links + QR */}
          <Reveal delay={240}>
          <div>
            <ul className="space-y-3">
              {appFeatures.map((f) => (
                <li
                  key={f.key}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
                >
                  <f.icon className="size-4.5 text-violet-600" />
                  {t(`site.app.${f.key}`)}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div
                className="grid size-24 gap-[2px] rounded-lg bg-white p-1.5"
                style={{ gridTemplateColumns: 'repeat(15, minmax(0, 1fr))' }}
              >
                {qrCells.map((on, i) => (
                  <span
                    key={i}
                    className={`rounded-[1px] ${on ? 'bg-slate-900' : 'bg-white'}`}
                  />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-slate-900">
                  {t('site.app.scan')}
                </p>
                <p className="text-slate-500">{t('site.app.download')}</p>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA STRIP ============ */}
      <Reveal>
        <section className="bg-gradient-to-r from-violet-700 to-fuchsia-700 py-14">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 lg:px-8">
            <div>
              <h2 className="font-display text-2xl font-bold lg:text-3xl">
                {t('site.hero.title1')} {t('site.hero.title2')}
              </h2>
              <p className="mt-1 flex items-center gap-2 text-white/80">
                <MapPin className="size-4" />
                {t('site.booking.location')}
              </p>
            </div>
            <a
              href="#book"
              className="btn-shine rounded-full bg-white px-7 py-3 text-sm font-bold text-violet-700 shadow-lg transition-transform hover:scale-[1.03]"
            >
              {t('site.hero.cta1')}
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  )
}

export default Home
