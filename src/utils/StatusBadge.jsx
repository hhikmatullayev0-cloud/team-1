import { useTranslation } from 'react-i18next'

const statusClasses = {
  pending: 'badge-warning',
  confirmed: 'badge-info',
  completed: 'badge-success',
  cancelled: 'badge-error',
  available: 'badge-success',
  busy: 'badge-warning',
  onLeave: 'badge-ghost',
  inTreatment: 'badge-warning',
  recovered: 'badge-success',
  critical: 'badge-error',
}

const StatusBadge = ({ status }) => {
  const { t } = useTranslation()
  const className = statusClasses[status] ?? 'badge-ghost'

  return (
    <span className={`badge ${className} badge-sm`}>
      {t(`statuses.${status}`)}
    </span>
  )
}

export default StatusBadge
