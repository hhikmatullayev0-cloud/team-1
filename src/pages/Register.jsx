import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Stethoscope,
  Sun,
  Moon,
  Globe,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  Phone,
  User,
  CheckCircle2,
} from 'lucide-react'
import useStore from '../store/useStore'
import EcgLine from '../components/EcgLine'
import { sendTelegramMessage } from '../utils/telegram'

const registerSchema = z.object({
  name: z.string().min(2, 'invalid_name'),
  email: z.string().email('invalid_email'),
  phone: z.string().min(7, 'invalid_phone'),
  password: z.string().min(6, 'short_password'),
})

const languages = [
  { code: 'uz', label: 'O‘zbek' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
]

const Register = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const registerUser = useStore((s) => s.registerUser)

  const fromLogin = location.state?.email
  const notice = location.state?.notice

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: fromLogin ?? '',
      phone: '',
      password: '',
    },
  })

  const onSubmit = (data) => {
    const result = registerUser(data)
    if (result.ok) {
      const msg = [
        '🆕 <b>YANGI FOYDALANUVCHI</b>',
        `👤 Ism: ${data.name}`,
        `📧 Email: ${data.email}`,
        `📞 Tel: ${data.phone}`,
        `📅 Sana: ${new Date().toLocaleDateString()}`,
      ].join('\n')
      sendTelegramMessage(msg)
      setDone(true)
      setTimeout(() => navigate('/kabinet', { replace: true }), 1800)
    } else if (result.reason === 'exists') {
      setError(t('register.emailExists'))
    }
  }

  const err = (field) => errors[field]?.message

  return (
    <div className="flex min-h-screen bg-base-100">
      {/* Branding panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden p-10 text-white lg:flex">
        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/95 via-[#8b5cf6]/90 to-[#c026d3]/85" />
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 -left-16 size-96 rounded-full bg-white/10" />

        <div className="relative flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
            <Stethoscope className="size-7" />
          </div>
          <div>
            <p className="font-display text-xl font-bold">{t('app.name')}</p>
            <p className="text-xs opacity-80">{t('app.tagline')}</p>
          </div>
        </div>

        <div className="relative">
          <EcgLine className="h-6 w-48 text-white/70" animated />
          <h1 className="mt-4 max-w-md font-display text-4xl font-bold leading-tight">
            {t('register.welcome')}
          </h1>
          <p className="mt-3 max-w-sm text-white/80">{t('register.welcomeDesc')}</p>
        </div>

        <p className="relative text-sm opacity-70">
          © 2026 {t('app.name')}. {t('login.rights')}
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex items-center justify-end gap-2 p-4">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-sm gap-1.5"
              aria-label={t('nav.toggleLang')}
            >
              <Globe className="size-4" />
              {languages.find((l) => l.code === i18n.language)?.label}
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
              <Moon className="size-4" />
            ) : (
              <Sun className="size-4" />
            )}
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center p-6">
          <div className="fade-up w-full max-w-md">
            <div className="mb-6 flex flex-col items-center lg:hidden">
              <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-content">
                <Stethoscope className="size-8" />
              </div>
              <h1 className="font-display text-2xl font-bold">
                {t('app.name')}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-bold lg:text-3xl">
                {t('register.title')}
              </h2>
              <EcgLine className="h-5 w-20 text-primary sm:hidden" />
            </div>
            <p className="mt-1 text-sm text-base-content/60">
              {t('register.subtitle')}
            </p>

            {notice && (
              <div className="alert alert-info mt-5 py-2 text-sm">
                {t('register.notice')}
              </div>
            )}

            {done ? (
              <div className="mt-10 flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="size-16 text-success" />
                <h3 className="mt-4 font-display text-xl font-bold">
                  {t('register.welcome')}
                </h3>
                <p className="mt-1 text-sm text-base-content/60">
                  {t('register.welcomeDesc')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">{t('register.name')}</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <User className="size-4 text-base-content/40" />
                    <input
                      type="text"
                      placeholder={t('register.namePlaceholder')}
                      className="grow"
                      {...register('name')}
                    />
                  </label>
                  {err('name') && (
                    <p className="mt-1 text-xs text-error">
                      {t(err('name'))}
                    </p>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">{t('register.email')}</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <Mail className="size-4 text-base-content/40" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="grow"
                      {...register('email')}
                    />
                  </label>
                  {err('email') && (
                    <p className="mt-1 text-xs text-error">
                      {t(err('email'))}
                    </p>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">{t('register.phone')}</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <Phone className="size-4 text-base-content/40" />
                    <input
                      type="tel"
                      placeholder="+998 90 123 45 67"
                      className="grow"
                      {...register('phone')}
                    />
                  </label>
                  {err('phone') && (
                    <p className="mt-1 text-xs text-error">
                      {t(err('phone'))}
                    </p>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">{t('register.password')}</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <Lock className="size-4 text-base-content/40" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="grow"
                      {...register('password')}
                    />
                    <button
                      type="button"
                      className="text-base-content/40 hover:text-base-content"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </label>
                  {err('password') && (
                    <p className="mt-1 text-xs text-error">
                      {t(err('password'))}
                    </p>
                  )}
                </div>

                {error && (
                  <div className="alert alert-error py-2 text-sm">{error}</div>
                )}

                <button type="submit" className="btn btn-primary w-full">
                  <UserPlus className="size-4" />
                  {t('register.submit')}
                </button>
              </form>
            )}

            <p className="mt-5 text-center text-sm text-base-content/60">
              {t('register.haveAccount')}{' '}
              <Link
                to="/login"
                className="font-semibold text-primary hover:underline"
              >
                {t('site.nav.login')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
