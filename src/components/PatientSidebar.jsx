import { NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard,
  CalendarCheck,
  Settings,
  Globe,
  LogOut,
  X,
} from 'lucide-react'
import useStore from '../store/useStore'

const PatientSidebar = ({ open, onClose }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const user = useStore((s) => s.user)
  const logout = useStore((s) => s.logout)

  const links = [
    { to: '/kabinet', label: t('patient.dashboard'), icon: LayoutDashboard, end: true },
    { to: '/kabinet/qabullarim', label: t('patient.myAppointments'), icon: CalendarCheck },
    { to: '/kabinet/sozlamalar', label: t('patient.settings'), icon: Settings },
  ]

  const handleClick = (to) => {
    navigate(to)
    onClose()
  }

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  const userName = user?.name ?? ''

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-base-200 transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-content shadow-sm">
              <LayoutDashboard className="size-5" />
            </div>
            <span className="font-display text-lg font-bold">
              {t('patient.title')}
            </span>
          </div>
          <button
            className="btn btn-ghost btn-sm lg:hidden"
            onClick={onClose}
            aria-label={t('common.close')}
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => handleClick(to)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-content'
                    : 'text-base-content/70 hover:bg-base-300 hover:text-base-content'
                }`
              }
            >
              <Icon className="size-5" />
              {label}
            </NavLink>
          ))}

          <NavLink
            to="/"
            onClick={() => handleClick('/')}
            className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-base-content/70 transition-colors hover:bg-base-300 hover:text-base-content"
          >
            <Globe className="size-5" />
            {t('patient.backToSite')}
          </NavLink>
        </nav>

        <div className="border-t border-base-300 p-4">
          <div className="flex items-center gap-3">
            {user?.photo ? (
              <img
                src={user.photo}
                alt={userName}
                referrerPolicy="no-referrer"
                className="size-10 rounded-full object-cover ring-2 ring-base-300"
              />
            ) : (
              <div className="avatar placeholder">
                <div className="size-10 rounded-full bg-primary text-primary-content">
                  <span className="text-sm font-bold">
                    {userName
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </span>
                </div>
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{userName}</p>
              <p className="truncate text-xs text-base-content/60">
                {t(`roles.${user?.role ?? 'patient'}`)}
              </p>
            </div>
            <button
              className="btn btn-ghost btn-sm btn-circle"
              onClick={handleLogout}
              aria-label={t('nav.logout')}
              title={t('nav.logout')}
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default PatientSidebar
