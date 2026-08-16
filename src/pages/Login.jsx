import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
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
  LogIn,
  HeartPulse,
  ShieldCheck,
  Clock,
  UserPlus,
  KeyRound,
} from 'lucide-react'
import useStore from '../store/useStore'
import EcgLine from '../components/EcgLine'
import CopyButton from '../components/CopyButton'

const loginSchema = z.object({
  email: z.string().email('invalid_email'),
  password: z.string().min(1, 'password_required'),
})

const languages = [
  { code: 'uz', label: 'O‘zbek' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
]

const features = [
  { key: 'quality', icon: HeartPulse },
  { key: 'team', icon: ShieldCheck },
  { key: 'hours', icon: Clock },
]

const Login = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const loginUser = useStore((s) => s.loginUser)

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const fillDemo = () => {
    setValue('email', 'admin@medicare.uz')
    setValue('password', 'admin123')
    setError('')
    setNotice('')
  }

  const onSubmit = (data) => {
    const result = loginUser(data.email, data.password)
    if (result.ok) {
      navigate(result.user.role === 'admin' ? '/panel' : '/kabinet', {
        replace: true,
      })
    } else if (result.reason === 'not_found') {
      navigate('/register', {
        state: { email: data.email, notice: true },
      })
    } else {
      setError(t('login.wrongPassword'))
    }
  }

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
        <div className="absolute inset-0 bg-gradient-to-br from-[#0e7490]/95 via-[#0d9488]/90 to-[#059669]/85" />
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
            {t('login.welcome')}
          </h1>
          <div className="mt-8 space-y-4">
            {features.map(({ key, icon: Icon }) => (
              <div key={key} className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <Icon className="size-5" />
                </div>
                <p className="opacity-95">{t(`login.features.${key}`)}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm opacity-70">
          © 2026 {t('app.name')}. {t('login.rights')}
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex items-center justify-end gap-2 p-4">
          {/* Language switcher */}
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
            <div className="mb-8 flex flex-col items-center lg:hidden">
              <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-content">
                <Stethoscope className="size-8" />
              </div>
              <h1 className="font-display text-2xl font-bold">
                {t('app.name')}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-bold lg:text-3xl">
                {t('login.welcome')}
              </h2>
              <EcgLine className="h-5 w-20 text-primary sm:hidden" />
            </div>
            <p className="mt-1 text-sm text-base-content/60">
              {t('login.subtitle')}
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">{t('login.email')}</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <Mail className="size-4 text-base-content/40" />
                  <input
                    type="email"
                    placeholder={t('login.emailPlaceholder')}
                    className="grow"
                    {...register('email')}
                  />
                </label>
                {errors.email && (
                  <p className="mt-1 text-xs text-error">
                    {errors.email.message === 'invalid_email'
                      ? t('login.invalidEmail')
                      : errors.email.message}
                  </p>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">{t('login.password')}</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <Lock className="size-4 text-base-content/40" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('login.passwordPlaceholder')}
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
                {errors.password && (
                  <p className="mt-1 text-xs text-error">
                    {errors.password.message === 'password_required'
                      ? t('login.passwordRequired')
                      : errors.password.message}
                  </p>
                )}
              </div>

              {error && (
                <div className="alert alert-error py-2 text-sm">{error}</div>
              )}
              {notice && (
                <div className="alert alert-info py-2 text-sm">{notice}</div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <LogIn className="size-4" />
                )}
                {t('login.signIn')}
              </button>
            </form>

            {/* Demo box */}
            <div className="mt-6 rounded-box border border-dashed border-base-300 bg-base-200/50 p-3 text-sm">
              <p className="flex items-center gap-1.5 font-medium">
                <KeyRound className="size-4 text-primary" />
                {t('login.demoHint')}
              </p>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span>
                    {t('login.demoEmail')} / {t('login.demoPass')}
                  </span>
                  <button
                    type="button"
                    onClick={fillDemo}
                    className="btn btn-ghost btn-xs text-primary"
                  >
                    {t('login.fill')}
                  </button>
                  <CopyButton
                    text="admin@medicare.uz / admin123"
                    className="text-primary hover:text-primary/70"
                  />
                </div>
                <p className="text-xs text-base-content/60">
                  {t('login.adminHint')}
                </p>
              </div>
            </div>

            {/* Register link */}
            <p className="mt-5 text-center text-sm text-base-content/60">
              {t('login.noAccount')}{' '}
              <Link
                to="/register"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                <UserPlus className="size-4" />
                {t('login.register')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
