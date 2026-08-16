import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Star, ArrowRight, Sparkles } from 'lucide-react'
import useStore from '../../store/useStore'
import Reveal from '../../components/Reveal'

const PublicDoctors = () => {
  const { t } = useTranslation()
  const doctors = useStore((s) => s.doctors)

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
            {t('site.docs.label')}
          </span>
          <h1
            className="fade-up mt-5 font-display text-4xl font-bold lg:text-5xl"
            style={{ animationDelay: '120ms' }}
          >
            {t('site.docs.title')}
          </h1>
          <p
            className="fade-up mx-auto mt-4 max-w-xl text-white/60"
            style={{ animationDelay: '240ms' }}
          >
            {t('site.docs.promoSub')}
          </p>
        </div>
      </section>

      {/* Doctors grid */}
      <section className="bg-slate-50 py-16">
        <Reveal>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:px-8">
          {doctors.map((d) => (
            <div
              key={d.id}
              className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={d.photo}
                  alt={d.name}
                  loading="lazy"
                  className="scale-img h-72 w-full object-cover"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
                    d.status === 'available'
                      ? 'bg-emerald-500/90 text-white'
                      : d.status === 'busy'
                        ? 'bg-amber-500/90 text-white'
                        : 'bg-slate-500/90 text-white'
                  }`}
                >
                  {t(`statuses.${d.status}`)}
                </span>
              </div>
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
                <Link
                  to="/#book"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  {t('site.services.book')}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        </Reveal>
      </section>
    </div>
  )
}

export default PublicDoctors
