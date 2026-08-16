import { TrendingUp, TrendingDown } from 'lucide-react'

const StatCard = ({ title, value, icon: Icon, color, trend, trendDown }) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    info: 'bg-info/10 text-info',
  }

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md">
      <div className="card-body flex-row items-center gap-4 p-5">
        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${colorClasses[color]}`}
        >
          <Icon className="size-6" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm text-base-content/60">{title}</p>
          <p className="font-display text-2xl font-bold">{value}</p>
          {trend && (
            <p
              className={`flex items-center gap-1 text-xs ${
                trendDown ? 'text-error' : 'text-success'
              }`}
            >
              {trendDown ? (
                <TrendingDown className="size-3.5" />
              ) : (
                <TrendingUp className="size-3.5" />
              )}
              {trend}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default StatCard
