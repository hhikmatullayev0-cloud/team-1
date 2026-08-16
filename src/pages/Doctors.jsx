import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { Plus, Pencil, Search, Star, Stethoscope } from 'lucide-react'
import useStore from '../store/useStore'
import Modal from '../components/Modal'
import StatusBadge from '../utils/StatusBadge'
import PageHeader from '../components/PageHeader'
import { specialties } from '../data/mockData'

const doctorSchema = z.object({
  name: z.string().min(2, 'name'),
  specialty: z.string().min(1, 'specialty'),
  experience: z.coerce.number().min(0, 'experience').max(50, 'experience'),
  rating: z.coerce.number().min(0, 'rating').max(5, 'rating'),
  patients: z.coerce.number().min(0, 'patients'),
  status: z.enum(['available', 'busy', 'onLeave']),
})

const initials = (name) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

const Doctors = () => {
  const { t } = useTranslation()
  const doctors = useStore((s) => s.doctors)
  const addDoctor = useStore((s) => s.addDoctor)
  const updateDoctor = useStore((s) => s.updateDoctor)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      name: '',
      specialty: 'cardiologist',
      experience: 1,
      rating: 4.5,
      patients: 0,
      status: 'available',
    },
  })

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return doctors.filter((d) => {
      const matchesQuery =
        d.name.toLowerCase().includes(q) ||
        t(`specialties.${d.specialty}`).toLowerCase().includes(q)
      const matchesStatus = status === 'all' || d.status === status
      return matchesQuery && matchesStatus
    })
  }, [doctors, query, status, t])

  const openAdd = () => {
    setEditing(null)
    reset({
      name: '',
      specialty: 'cardiologist',
      experience: 1,
      rating: 4.5,
      patients: 0,
      status: 'available',
    })
    setModalOpen(true)
  }

  const openEdit = (doctor) => {
    setEditing(doctor)
    reset({
      name: doctor.name,
      specialty: doctor.specialty,
      experience: doctor.experience,
      rating: doctor.rating,
      patients: doctor.patients,
      status: doctor.status,
    })
    setModalOpen(true)
  }

  const onSubmit = (data) => {
    if (editing) {
      updateDoctor(editing.id, data)
    } else {
      addDoctor(data)
    }
    setModalOpen(false)
  }

  const err = (field) => errors[field]?.message

  return (
    <div className="space-y-4">
      <PageHeader title={t('doctors.title')} subtitle={t('doctors.subtitle')}>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus className="size-4" />
          {t('doctors.addDoctor')}
        </button>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2">
          <Search className="size-4 text-base-content/50" />
          <input
            type="text"
            placeholder={t('common.search')}
            className="input input-sm w-full max-w-xs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="join">
          {['all', 'available', 'busy', 'onLeave'].map((s) => (
            <button
              key={s}
              className={`btn btn-sm join-item ${status === s ? 'btn-active' : ''}`}
              onClick={() => setStatus(s)}
            >
              {s === 'all' ? t('common.all') : t(`statuses.${s}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((d) => (
          <div
            key={d.id}
            className="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="card-body p-5">
              <div className="flex items-start justify-between">
                {d.photo ? (
                  <img
                    src={d.photo}
                    alt={d.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="size-14 rounded-2xl object-cover ring-2 ring-base-300"
                  />
                ) : (
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
                    {initials(d.name)}
                  </div>
                )}
                <StatusBadge status={d.status} />
              </div>

              <div className="mt-3">
                <h3 className="text-lg font-bold">{d.name}</h3>
                <p className="text-sm text-base-content/60">
                  {t(`specialties.${d.specialty}`)}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-base-200 pt-3 text-sm">
                <span className="text-base-content/60">
                  {t('doctors.experience')}:{' '}
                  <span className="font-semibold text-base-content">
                    {d.experience} {t('doctors.years')}
                  </span>
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  <Star className="size-4 fill-warning text-warning" />
                  {d.rating.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-base-content/60">
                  {d.patients} {t('doctors.patients')}
                </span>
                <button
                  className="btn btn-ghost btn-xs"
                  onClick={() => openEdit(d)}
                  aria-label={t('common.edit')}
                >
                  <Pencil className="size-4" />
                  {t('common.edit')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card border border-base-300 bg-base-100">
          <div className="card-body items-center py-12 text-base-content/50">
            <Stethoscope className="mb-2 size-10 opacity-40" />
            {t('common.notFound')}
          </div>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t('doctors.editDoctor') : t('doctors.addDoctor')}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setModalOpen(false)}>
              {t('common.cancel')}
            </button>
            <button className="btn btn-primary" form="doctor-form" type="submit">
              {t('common.save')}
            </button>
          </>
        }
      >
        <form id="doctor-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('common.name')}</span>
            </label>
            <input
              type="text"
              className={`input input-bordered ${err('name') ? 'input-error' : ''}`}
              placeholder="Dr. John Doe"
              {...register('name')}
            />
            {err('name') && <p className="mt-1 text-xs text-error">{t(err('name'))}</p>}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('doctors.specialty')}</span>
            </label>
            <select
              className={`select select-bordered ${err('specialty') ? 'select-error' : ''}`}
              {...register('specialty')}
            >
              {specialties.map((s) => (
                <option key={s} value={s}>
                  {t(`specialties.${s}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('doctors.experience')}</span>
              </label>
              <input
                type="number"
                min="0"
                max="50"
                className={`input input-bordered ${err('experience') ? 'input-error' : ''}`}
                {...register('experience')}
              />
              {err('experience') && (
                <p className="mt-1 text-xs text-error">{t(err('experience'))}</p>
              )}
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('doctors.rating')}</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                className={`input input-bordered ${err('rating') ? 'input-error' : ''}`}
                {...register('rating')}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('doctors.patients')}</span>
              </label>
              <input
                type="number"
                min="0"
                className={`input input-bordered ${err('patients') ? 'input-error' : ''}`}
                {...register('patients')}
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('common.status')}</span>
            </label>
            <select className="select select-bordered" {...register('status')}>
              <option value="available">{t('statuses.available')}</option>
              <option value="busy">{t('statuses.busy')}</option>
              <option value="onLeave">{t('statuses.onLeave')}</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Doctors
