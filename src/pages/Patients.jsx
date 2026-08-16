import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { Plus, Pencil, Trash2, Search, Users } from 'lucide-react'
import useStore from '../store/useStore'
import Modal from '../components/Modal'
import StatusBadge from '../utils/StatusBadge'
import PageHeader from '../components/PageHeader'

const patientSchema = z.object({
  name: z.string().min(2, 'name'),
  age: z.coerce.number().min(0, 'age').max(120, 'age'),
  gender: z.enum(['male', 'female']),
  phone: z.string().min(7, 'phone'),
  diagnosis: z.string().min(2, 'diagnosis'),
  status: z.enum(['inTreatment', 'recovered', 'critical']),
})

const Patients = () => {
  const { t } = useTranslation()
  const patients = useStore((s) => s.patients)
  const addPatient = useStore((s) => s.addPatient)
  const updatePatient = useStore((s) => s.updatePatient)
  const deletePatient = useStore((s) => s.deletePatient)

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
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: '',
      age: 30,
      gender: 'male',
      phone: '',
      diagnosis: '',
      status: 'inTreatment',
    },
  })

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return patients.filter((p) => {
      const matchesQuery =
        p.name.toLowerCase().includes(q) ||
        p.diagnosis.toLowerCase().includes(q) ||
        p.phone.toLowerCase().includes(q)
      const matchesStatus = status === 'all' || p.status === status
      return matchesQuery && matchesStatus
    })
  }, [patients, query, status])

  const openAdd = () => {
    setEditing(null)
    reset({
      name: '',
      age: 30,
      gender: 'male',
      phone: '',
      diagnosis: '',
      status: 'inTreatment',
    })
    setModalOpen(true)
  }

  const openEdit = (patient) => {
    setEditing(patient)
    reset({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      diagnosis: patient.diagnosis,
      status: patient.status,
    })
    setModalOpen(true)
  }

  const onSubmit = (data) => {
    const lastVisit = new Date().toISOString().slice(0, 10)
    if (editing) {
      updatePatient(editing.id, { ...data, lastVisit })
    } else {
      addPatient({ ...data, lastVisit })
    }
    setModalOpen(false)
  }

  const handleDelete = (id) => {
    if (window.confirm(t('common.deleteConfirm'))) {
      deletePatient(id)
    }
  }

  const err = (field) => errors[field]?.message

  return (
    <div className="space-y-4">
      <PageHeader title={t('patients.title')} subtitle={t('patients.subtitle')}>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus className="size-4" />
          {t('patients.addPatient')}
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
          {['all', 'inTreatment', 'recovered', 'critical'].map((s) => (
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

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-4">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('common.name')}</th>
                  <th>{t('patients.age')}</th>
                  <th>{t('patients.gender')}</th>
                  <th>{t('common.phone')}</th>
                  <th>{t('patients.diagnosis')}</th>
                  <th>{t('patients.lastVisit')}</th>
                  <th>{t('common.status')}</th>
                  <th className="text-right">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {p.photo ? (
                          <img
                            src={p.photo}
                            alt={p.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="size-9 rounded-full object-cover ring-2 ring-base-300"
                          />
                        ) : (
                          <div className="avatar placeholder">
                            <div className="size-9 rounded-full bg-neutral text-neutral-content">
                              <span className="text-xs font-bold">
                                {p.name
                                  .split(' ')
                                  .slice(0, 2)
                                  .map((w) => w[0])
                                  .join('')}
                              </span>
                            </div>
                          </div>
                        )}
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td>{p.age}</td>
                    <td>{t(`patients.${p.gender}`)}</td>
                    <td>{p.phone}</td>
                    <td>{p.diagnosis}</td>
                    <td>{p.lastVisit}</td>
                    <td>
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          className="btn btn-ghost btn-xs"
                          onClick={() => openEdit(p)}
                          aria-label={t('common.edit')}
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          className="btn btn-ghost btn-xs text-error"
                          onClick={() => handleDelete(p.id)}
                          aria-label={t('common.delete')}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-8 text-center text-base-content/50"
                    >
                      <Users className="mx-auto mb-2 size-8 opacity-40" />
                      {t('common.notFound')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t('patients.editPatient') : t('patients.addPatient')}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setModalOpen(false)}>
              {t('common.cancel')}
            </button>
            <button className="btn btn-primary" form="patient-form" type="submit">
              {t('common.save')}
            </button>
          </>
        }
      >
        <form
          id="patient-form"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('common.name')}</span>
            </label>
            <input
              type="text"
              className={`input input-bordered ${err('name') ? 'input-error' : ''}`}
              placeholder="John Doe"
              {...register('name')}
            />
            {err('name') && <p className="mt-1 text-xs text-error">{t(err('name'))}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('patients.age')}</span>
              </label>
              <input
                type="number"
                min="0"
                max="120"
                className={`input input-bordered ${err('age') ? 'input-error' : ''}`}
                {...register('age')}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('patients.gender')}</span>
              </label>
              <select className="select select-bordered" {...register('gender')}>
                <option value="male">{t('patients.male')}</option>
                <option value="female">{t('patients.female')}</option>
              </select>
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('common.phone')}</span>
            </label>
            <input
              type="tel"
              className={`input input-bordered ${err('phone') ? 'input-error' : ''}`}
              placeholder="+998 90 123 45 67"
              {...register('phone')}
            />
            {err('phone') && <p className="mt-1 text-xs text-error">{t(err('phone'))}</p>}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('patients.diagnosis')}</span>
            </label>
            <input
              type="text"
              className={`input input-bordered ${err('diagnosis') ? 'input-error' : ''}`}
              placeholder="Diagnosis"
              {...register('diagnosis')}
            />
            {err('diagnosis') && (
              <p className="mt-1 text-xs text-error">{t(err('diagnosis'))}</p>
            )}
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('common.status')}</span>
            </label>
            <select className="select select-bordered" {...register('status')}>
              <option value="inTreatment">{t('statuses.inTreatment')}</option>
              <option value="recovered">{t('statuses.recovered')}</option>
              <option value="critical">{t('statuses.critical')}</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Patients
