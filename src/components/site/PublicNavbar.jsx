import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Stethoscope,
  Globe,
  Menu,
  X,
  LogIn,
  LogOut,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react'
import useStore from '../../store/useStore'

const languages = [
  { code: 'uz', label: 'O‘zbek' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
]

const PublicNavbar = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const user = useStore((s) => s.user)
  const logout = useStore((s) => s.logout)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  const links = [
    { to: '/', label: t('site.nav.home'), end: true },
    { to: '/xizmatlar', label: t('site.nav.services') },
    { to: '/shifokorlar', label: t('site.nav.doctors') },
    { to: '/kontakt', label: t('site.nav.contact') },
  ]

  const linkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'text-white'
        : 'text-white/70 hover:text-white'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 bg-[#0b1020]/85 backdrop-blur-lg transition-all duration-300 ${
        scrolled ? 'nav-scrolled' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center gap-4 px-4 transition-all duration-300 lg:px-8 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            <Stethoscope className="size-5 text-white" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-lg font-bold tracking-wide">
              MediCare
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/50">
              Health Clinic
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Language switcher */}
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-sm text-white/70 hover:text-white"
              aria-label={t('nav.toggleLang')}
            >
              <Globe className="size-4" />
              <span className="hidden sm:inline">
                {languages.find((l) => l.code === i18n.language)?.label}
              </span>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu z-50 mt-2 w-40 rounded-box border border-white/10 bg-[#141a33] p-2 shadow-xl"
            >
              {languages.map((l) => (
                <li key={l.code}>
                  <button
                    className={
                      i18n.language === l.code
                        ? 'active text-white'
                        : 'text-white/80'
                    }
                    onClick={() => i18n.changeLanguage(l.code)}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link
                  to="/panel"
                  className="hidden items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white sm:inline-flex"
                >
                  <LayoutDashboard className="size-4" />
                  Panel
                </Link>
              ) : (
                <Link
                  to="/kabinet"
                  className="hidden items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white sm:inline-flex"
                >
                  <LayoutDashboard className="size-4" />
                  {t('patient.title')}
                </Link>
              )}
              <div className="flex items-center gap-2">
                {user.photo && (
                  <img
                    src={user.photo}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="size-8 rounded-full object-cover ring-2 ring-violet-400/60"
                  />
                )}
                <span className="hidden text-sm font-medium md:inline">
                  {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="btn btn-ghost btn-sm text-white/70 hover:text-white"
                  aria-label={t('nav.logout')}
                  title={t('nav.logout')}
                >
                  <LogOut className="size-4" />
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="btn btn-ghost btn-sm text-white/70 hover:text-white"
            >
              <LogIn className="size-4" />
              <span className="hidden sm:inline">{t('site.nav.login')}</span>
            </Link>
          )}

          <Link
            to="/#book"
            className="btn-shine hidden items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            <Sparkles className="size-4" />
            {t('site.nav.book')}
          </Link>

          {/* Mobile toggle */}
          <button
            className="btn btn-ghost btn-sm text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={t('nav.openMenu')}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:text-white'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/#book"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold"
          >
            <Sparkles className="size-4" />
            {t('site.nav.book')}
          </Link>
        </nav>
      )}
    </header>
  )
}

export default PublicNavbar
