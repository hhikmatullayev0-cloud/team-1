import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, CalendarCheck } from 'lucide-react'
import useStore from '../../store/useStore'
import StatusBadge from '../../utils/StatusBadge'
import PageHeader from '../../components/PageHeader'

const statuses = ['pending', 'confirmed', 'completed', 'cancelled']

const MyAppointments = () => {
  const { t } = useTranslation()
  const user = useStore((s) => s.user)
  const appointments = useStore((s) => s.appointments)
  const deleteAppointment = useStore((s) => s.deleteAppointment)

  const mine = appointments
    .filter((a) => a.patient === user?.name)
    .sort(
      (a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`),
    )

  const handleCancel = (id) => {
    if (window.confirm(t('patient.cancelConfirm'))) {
      deleteAppointment(id)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title={t('patient.myAppointments')}
        subtitle={t('patient.subtitle')}
      >
        <Link to="/#book" className="btn btn-primary">
          <Plus className="size-4" />
          {t('patient.bookNew')}
        </Link>
      </PageHeader>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-4">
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
                  <th className="text-right">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {mine.map((a) => (
                  <tr key={a.id}>
                    <td className="font-medium">#{a.id}</td>
                    <td>{a.doctor}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td>{t(`appointments.${a.type}`)}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="text-right">
                      {a.status !== 'completed' && a.status !== 'cancelled' && (
                        <button
                          className="btn btn-ghost btn-xs text-error"
                          onClick={() => handleCancel(a.id)}
                          aria-label={t('common.delete')}
                          title={t('patient.cancelAppointment')}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {mine.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-base-content/50"
                    >
                      <CalendarCheck className="mx-auto mb-2 size-10 opacity-40" />
                      <p>{t('patient.empty')}</p>
                      <Link
                        to="/#book"
                        className="btn btn-primary btn-sm mt-3"
                      >
                        <Plus className="size-4" />
                        {t('patient.bookNew')}
                      </Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Status legend */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-base-content/60">
        {statuses.map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <StatusBadge status={s} />
          </span>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments
