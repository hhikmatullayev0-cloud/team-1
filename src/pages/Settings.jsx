import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Moon,
  Sun,
  Globe,
  Palette,
  User,
  ShieldCheck,
  Calendar,
  Save,
} from 'lucide-react'
import useStore from '../store/useStore'
import PageHeader from '../components/PageHeader'
import CopyButton from '../components/CopyButton'

const languages = [
  { code: 'uz', label: "O'zbek tili" },
  { code: 'ru', label: 'Русский язык' },
  { code: 'en', label: 'English' },
]

const Settings = () => {
  const { t, i18n } = useTranslation()
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const user = useStore((s) => s.user)
  const updateProfile = useStore((s) => s.updateProfile)
  const showToast = useStore((s) => s.showToast)

  const [name, setName] = useState(user?.name ?? t('settings.doctorName'))
  const [phone, setPhone] = useState(user?.phone ?? '')

  const userName = user?.name ?? t('settings.doctorName')
  const roleLabel = t(`roles.${user?.role ?? 'patient'}`)

  const saveProfile = (e) => {
    e.preventDefault()
    updateProfile({ name, phone })
    showToast(t('settings.saved'))
  }

  return (
    <div className="space-y-4">
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Profile */}
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <div className="mb-4 flex items-center gap-2">
              <User className="size-5 text-primary" />
              <h2 className="font-display font-semibold">
                {t('settings.editProfile')}
              </h2>
            </div>
            <p className="mb-4 text-sm text-base-content/60">
              {t('settings.editProfileDesc')}
            </p>

            <div className="mb-5 flex items-center gap-4">
              {user?.photo ? (
                <img
                  src={user.photo}
                  alt={userName}
                  referrerPolicy="no-referrer"
                  className="size-16 rounded-full object-cover ring-4 ring-primary/20"
                />
              ) : (
                <div className="avatar placeholder">
                  <div className="size-16 rounded-full bg-primary text-primary-content">
                    <span className="text-xl font-bold">
                      {userName
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </span>
                  </div>
                </div>
              )}
              <div>
                <p className="text-lg font-bold">{userName}</p>
                <p className="text-sm text-base-content/60">{roleLabel}</p>
              </div>
            </div>

            <form onSubmit={saveProfile} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">{t('common.name')}</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">{t('common.phone')}</span>
                </label>
                <input
                  type="tel"
                  className="input input-bordered"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <Save className="size-4" />
                {t('settings.saveProfile')}
              </button>
            </form>
          </div>
        </div>

        {/* Account */}
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary" />
              <h2 className="font-display font-semibold">
                {t('settings.account')}
              </h2>
            </div>
            <p className="mb-4 text-sm text-base-content/60">
              {t('settings.accountDesc')}
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-xl bg-base-200/60 px-4 py-3">
                <span className="text-base-content/60">
                  {t('settings.emailLabel')}
                </span>
                <span className="flex items-center gap-2 font-medium">
                  {user?.email}
                  <CopyButton text={user?.email ?? ''} className="text-primary" />
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-base-200/60 px-4 py-3">
                <span className="text-base-content/60">{t('settings.roleLabel')}</span>
                <span className="badge badge-primary badge-sm font-semibold">
                  {roleLabel}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-base-200/60 px-4 py-3">
                <span className="flex items-center gap-1.5 text-base-content/60">
                  <Calendar className="size-4" />
                  {t('settings.memberSince')}
                </span>
                <span className="font-medium">{user?.joined ?? '—'}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-base-200/60 px-4 py-3">
                <span className="text-base-content/60">
                  {t('common.phone')}
                </span>
                <span className="flex items-center gap-2 font-medium">
                  {user?.phone || '—'}
                  {user?.phone && (
                    <CopyButton text={user.phone} className="text-primary" />
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="card border border-base-300 bg-base-100 shadow-sm lg:col-span-2">
          <div className="card-body p-5">
            <div className="mb-4 flex items-center gap-2">
              <Palette className="size-5 text-primary" />
              <h2 className="font-display font-semibold">
                {t('settings.appearance')}
              </h2>
            </div>
            <p className="mb-4 text-sm text-base-content/60">
              {t('settings.appearanceDesc')}
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">{t('settings.theme')}</span>
                </label>
                <div className="join">
                  <button
                    className={`btn btn-sm join-item flex-1 ${
                      theme === 'light' ? 'btn-active' : ''
                    }`}
                    onClick={() => theme === 'dark' && toggleTheme()}
                  >
                    <Sun className="size-4" />
                    {t('settings.themeLight')}
                  </button>
                  <button
                    className={`btn btn-sm join-item flex-1 ${
                      theme === 'dark' ? 'btn-active' : ''
                    }`}
                    onClick={() => theme === 'light' && toggleTheme()}
                  >
                    <Moon className="size-4" />
                    {t('settings.themeDark')}
                  </button>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">{t('settings.language')}</span>
                </label>
                <div className="relative">
                  <Globe className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-base-content/40" />
                  <select
                    className="select select-bordered w-full pl-9"
                    value={i18n.language}
                    onChange={(e) => i18n.changeLanguage(e.target.value)}
                    aria-label={t('settings.language')}
                  >
                    {languages.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="mt-1 text-xs text-base-content/50">
                  {t('settings.languageDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
