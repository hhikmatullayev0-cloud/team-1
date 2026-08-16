import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Stethoscope,
  MapPin,
  Phone,
  Clock,
  HeartPulse,
  Send,
} from 'lucide-react'
import CopyButton from '../CopyButton'
import { telegramLink } from '../../config'

const PublicFooter = () => {
  const { t } = useTranslation()

  const quickLinks = [
    { to: '/', label: t('site.nav.home') },
    { to: '/xizmatlar', label: t('site.nav.services') },
    { to: '/shifokorlar', label: t('site.nav.doctors') },
    { to: '/kontakt', label: t('site.nav.contact') },
    { to: '/login', label: t('site.nav.login') },
  ]

  return (
    <footer className="border-t border-white/10 bg-[#080c18]">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600">
                <Stethoscope className="size-5 text-white" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-lg font-bold">MediCare</p>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/50">
                  Health Clinic
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {t('site.footer.desc')}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/40">
              <HeartPulse className="size-4 text-fuchsia-400" />
              {t('site.footer.stories')}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/80">
              {t('site.footer.quickLinks')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to + l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/60 transition-colors hover:text-violet-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/80">
              {t('site.footer.contactUs')}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-violet-400" />
                {t('site.contact.addressVal')}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-violet-400" />
                <span className="min-w-0 flex-1">
                  {t('site.contact.emergencyVal')}
                </span>
                <CopyButton
                  text={t('site.contact.emergencyVal')}
                  className="shrink-0 text-white/40 hover:text-white/80"
                />
              </li>
              <li>
                <a
                  href={telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 transition-colors hover:bg-violet-500/20 hover:text-white"
                >
                  <Send className="size-4" />
                  {t('site.footer.telegram')}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-violet-400" />
                {t('site.contact.hoursVal')}
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/10 p-6">
            <p className="font-display text-lg font-bold">
              {t('site.booking.title')}
            </p>
            <p className="mt-2 text-sm text-white/60">
              {t('site.hero.desc')}
            </p>
            <Link
              to="/#book"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-transform hover:scale-[1.03]"
            >
              {t('site.nav.book')}
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/40">
          © 2026 MediCare Health Clinic. {t('site.footer.rights')}
        </div>
      </div>
    </footer>
  )
}

export default PublicFooter
