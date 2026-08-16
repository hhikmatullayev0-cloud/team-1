import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Stethoscope,
  Plus,
  ArrowRight,
} from 'lucide-react'
import useStore from '../../store/useStore'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../utils/StatusBadge'
import PageHeader from '../../components/PageHeader'

const PatientDashboard = () => {
  const { t } = useTranslation()
  const user = useStore((s) => s.user)
  const appointments = useStore((s) => s.appointments)
  const doctors = useStore((s) => s.doctors)

  const mine = appointments.filter((a) => a.patient === user?.name)
  const upcoming = mine
    .filter((a) => a.status === 'pending' || a.status === 'confirmed')
    .sort(
      (a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`),
    )
  const completed = mine.filter((a) => a.status === 'completed').length

  const next = upcoming[0]

  const firstName = user?.name?.split(' ')[0] ?? ''

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${t('patient.welcome')} ${firstName}!`}
        subtitle={t('patient.subtitle')}
      >
        <Link to="/#book" className="btn btn-primary">
          <Plus className="size-4" />
          {t('patient.bookNew')}
        </Link>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t('patient.stats.total')}
          value={mine.length}
          icon={CalendarCheck}
          color="primary"
        />
        <StatCard
          title={t('patient.stats.upcoming')}
          value={upcoming.length}
          icon={Clock}
          color="info"
        />
        <StatCard
          title={t('patient.stats.completed')}
          value={completed}
          icon={CheckCircle2}
          color="success"
        />
        <StatCard
          title={t('patient.stats.doctors')}
          value={doctors.length}
          icon={Stethoscope}
          color="warning"
        />
      </div>

      {/* Next appointment */}
      <div className="card border border-base-300 bg-gradient-to-br from-primary to-accent text-primary-content shadow-sm">
        <div className="card-body p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm opacity-80">
                {t('patient.nextAppointment')}
              </p>
              {next ? (
                <>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {next.doctor}
                  </h3>
                  <p className="mt-1 text-sm opacity-90">
                    {next.date} — {next.time} ·{' '}
                    {t(`appointments.${next.type}`)}
                  </p>
                </>
              ) : (
                <>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {t('patient.noNext')}
                  </h3>
                  <p className="mt-1 text-sm opacity-90">
                    {t('patient.empty')}
                  </p>
                </>
              )}
            </div>
            <Link
              to="/#book"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary shadow-lg transition-transform hover:scale-[1.03]"
            >
              {t('patient.bookNew')}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent appointments */}
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display font-semibold">
              {t('patient.recentAppointments')}
            </h2>
            <Link
              to="/kabinet/qabullarim"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              {t('patient.viewAll')}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('dashboard.appointmentNo')}</th>
                  <th>{t('dashboard.doctor')}</th>
                  <th>{t('common.date')}</th>
                  <th>{t('dashboard.time')}</th>
                  <th>{t('appointments.type')}</th>
                  <th>{t('common.status')}</th>
                </tr>
              </thead>
              <tbody>
                {mine
                  .sort(
                    (a, b) =>
                      new Date(`${b.date}T${b.time}`) -
                      new Date(`${a.date}T${a.time}`),
                  )
                  .slice(0, 5)
                  .map((a) => (
                    <tr key={a.id}>
                      <td className="font-medium">#{a.id}</td>
                      <td>{a.doctor}</td>
                      <td>{a.date}</td>
                      <td>{a.time}</td>
                      <td>{t(`appointments.${a.type}`)}</td>
                      <td>
                        <StatusBadge status={a.status} />
                      </td>
                    </tr>
                  ))}
                {mine.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-8 text-center text-base-content/50"
                    >
                      {t('patient.empty')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientDashboard
