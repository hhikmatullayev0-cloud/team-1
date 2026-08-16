import { useTranslation } from 'react-i18next'
import DeptIcon from './DeptIcon'

const DeptCard = ({ specialty }) => {
  const { t } = useTranslation()

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-100">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600" />
      <div className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-fuchsia-600 group-hover:text-white">
        <DeptIcon specialty={specialty} />
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900">
        {t(`specialties.${specialty}`)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        {t(`site.deptDesc.${specialty}`)}
      </p>
    </div>
  )
}

export default DeptCard
