import { useTranslation } from 'react-i18next'
import {
  Users,
  CalendarCheck,
  Stethoscope,
  Wallet,
  TrendingUp,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import useStore from '../store/useStore'
import StatCard from '../components/StatCard'
import StatusBadge from '../utils/StatusBadge'
import PageHeader from '../components/PageHeader'
import { appointmentsByMonth, revenueByMonth } from '../data/mockData'

const formatMoney = (n, lng) =>
  new Intl.NumberFormat(lng === 'ru' ? 'ru-RU' : lng === 'en' ? 'en-US' : 'uz-UZ', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n)

const monthLabel = (m, lng) =>
  new Intl.DateTimeFormat(lng === 'ru' ? 'ru-RU' : lng === 'en' ? 'en-US' : 'uz-UZ', {
    month: 'short',
  }).format(new Date(2026, m, 1))

const Dashboard = () => {
  const { t, i18n } = useTranslation()
  const lng = i18n.language

  const patients = useStore((s) => s.patients)
  const doctors = useStore((s) => s.doctors)
  const appointments = useStore((s) => s.appointments)

  const today = '2026-08-15'
  const todayAppointments = appointments.filter((a) => a.date === today)
  const confirmedToday = todayAppointments.filter(
    (a) => a.status === 'confirmed',
  ).length

  const revenue = appointments
    .filter((a) => a.status !== 'cancelled')
    .reduce((acc) => acc + 400000, 0)

  const recentAppointments = [...appointments]
    .sort((a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`))
    .slice(0, 5)

  const chartData = (data) =>
    data.map((d) => ({ ...d, label: monthLabel(d.month, lng) }))

  const tooltipStyle = {
    backgroundColor: 'var(--color-base-100)',
    border: '1px solid var(--color-base-300)',
    borderRadius: '0.75rem',
    color: 'var(--color-base-content)',
    fontSize: '0.875rem',
  }

  return (
    <div className="space-y-6">
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.subtitle')} />

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t('dashboard.totalPatients')}
          value={patients.length}
          icon={Users}
          color="primary"
          trend={`+${Math.round(patients.length * 0.1)} ${t('dashboard.newThisMonth')}`}
        />
        <StatCard
          title={t('dashboard.appointmentsToday')}
          value={todayAppointments.length}
          icon={CalendarCheck}
          color="info"
          trend={`${confirmedToday} ${t('dashboard.confirmed')}`}
        />
        <StatCard
          title={t('dashboard.doctorsCount')}
          value={doctors.length}
          icon={Stethoscope}
          color="success"
          trend={`${doctors.filter((d) => d.status === 'available').length} ${t('statuses.available')}`}
        />
        <StatCard
          title={t('dashboard.revenue')}
          value={`${formatMoney(revenue, lng)} so'm`}
          icon={Wallet}
          color="warning"
          trend="+15%"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="size-5 text-primary" />
              <h2 className="font-display font-semibold">{t('dashboard.revenueByMonth')}</h2>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData(revenueByMonth)}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-base-300)" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="var(--color-base-content)" />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    stroke="var(--color-base-content)"
                    tickFormatter={(v) => formatMoney(v, lng)}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) =>
                      `${new Intl.NumberFormat('uz-UZ').format(value)} so'm`
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body p-5">
            <div className="mb-4 flex items-center gap-2">
              <CalendarCheck className="size-5 text-info" />
              <h2 className="font-display font-semibold">{t('dashboard.appointmentsByMonth')}</h2>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData(appointmentsByMonth)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-base-300)" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="var(--color-base-content)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--color-base-content)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="appointments" fill="var(--color-info)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Recent appointments */}
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          <h2 className="font-display font-semibold">{t('dashboard.recentAppointments')}</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('dashboard.appointmentNo')}</th>
                  <th>{t('dashboard.patient')}</th>
                  <th>{t('dashboard.doctor')}</th>
                  <th>{t('common.date')}</th>
                  <th>{t('dashboard.time')}</th>
                  <th>{t('common.status')}</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map((a) => (
                  <tr key={a.id}>
                    <td className="font-medium">#{a.id}</td>
                    <td>{a.patient}</td>
                    <td>{a.doctor}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
