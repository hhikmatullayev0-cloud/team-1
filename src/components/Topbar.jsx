import { useTranslation } from 'react-i18next'
import { Menu, Moon, Sun, Bell, Globe } from 'lucide-react'
import useStore from '../store/useStore'

const languages = [
  { code: 'uz', label: 'O‘zbek' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
]

const Topbar = ({ onMenuClick }) => {
  const { t, i18n } = useTranslation()
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-base-300 bg-base-100/80 px-4 py-3 backdrop-blur lg:px-6">
      <button
        className="btn btn-ghost btn-sm lg:hidden"
        onClick={onMenuClick}
        aria-label={t('nav.openMenu')}
      >
        <Menu className="size-5" />
      </button>

      <div className="form-control hidden md:block">
        <input
          type="text"
          placeholder={t('common.search')}
          className="input input-sm w-64 rounded-full border-base-300"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Language switcher */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-sm gap-1.5"
            aria-label={t('nav.toggleLang')}
          >
            <Globe className="size-5" />
            <span className="hidden sm:inline">
              {languages.find((l) => l.code === i18n.language)?.label}
            </span>
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu z-50 mt-2 w-40 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
          >
            {languages.map((l) => (
              <li key={l.code}>
                <button
                  className={i18n.language === l.code ? 'active' : ''}
                  onClick={() => i18n.changeLanguage(l.code)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <button
          className="btn btn-ghost btn-sm"
          onClick={toggleTheme}
          aria-label={t('nav.toggleTheme')}
        >
          {theme === 'light' ? (
            <Moon className="size-5" />
          ) : (
            <Sun className="size-5" />
          )}
        </button>

        <button
          className="btn btn-ghost btn-sm relative"
          aria-label={t('nav.notifications')}
        >
          <Bell className="size-5" />
          <span className="badge badge-error badge-xs absolute right-1 top-1 size-2 p-0" />
        </button>
      </div>
    </header>
  )
}

export default Topbar
