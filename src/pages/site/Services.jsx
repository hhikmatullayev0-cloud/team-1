import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Sparkles } from 'lucide-react'
import DeptCard from '../../components/site/DeptCard'
import Reveal from '../../components/Reveal'
import { specialties } from '../../data/mockData'

const Services = () => {
  const { t } = useTranslation()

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
            {t('site.depts.label')}
          </span>
          <h1
            className="fade-up mt-5 font-display text-4xl font-bold lg:text-5xl"
            style={{ animationDelay: '120ms' }}
          >
            {t('site.services.title')}
          </h1>
          <p
            className="fade-up mx-auto mt-4 max-w-xl text-white/60"
            style={{ animationDelay: '240ms' }}
          >
            {t('site.services.subtitle')}
          </p>
        </div>
      </section>

      {/* Departments grid */}
      <section className="bg-slate-50 py-16">
        <Reveal>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:px-8">
          {specialties.map((s) => (
            <DeptCard key={s} specialty={s} />
          ))}
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div className="mx-auto mt-12 max-w-7xl px-4 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-violet-700 to-fuchsia-700 px-8 py-7 text-white">
            <div>
              <h3 className="font-display text-xl font-bold lg:text-2xl">
                {t('site.hero.title1')} {t('site.hero.title2')}
              </h3>
              <p className="mt-1 text-sm text-white/80">
                {t('site.booking.title')} — {t('site.booking.location')}
              </p>
            </div>
            <Link
              to="/#book"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-violet-700 shadow-lg transition-transform hover:scale-[1.03]"
            >
              {t('site.services.book')}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        </Reveal>
      </section>
    </div>
  )
}

export default Services
