import EcgLine from './EcgLine'

const PageHeader = ({ title, subtitle, children }) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <div className="flex items-center gap-3">
        <h1 className="font-display text-2xl font-bold lg:text-3xl">{title}</h1>
        <EcgLine className="hidden h-5 w-24 text-primary sm:block" />
      </div>
      <p className="mt-1 text-sm text-base-content/60">{subtitle}</p>
    </div>
    {children && <div className="flex items-center gap-2">{children}</div>}
  </div>
)

export default PageHeader
