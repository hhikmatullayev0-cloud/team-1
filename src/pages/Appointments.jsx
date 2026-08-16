import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, CalendarCheck } from 'lucide-react'
import useStore from '../store/useStore'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'

const appointmentSchema = z.object({
  patient: z.string().min(1, 'patient'),
  doctor: z.string().min(1, 'doctor'),
  date: z.string().min(1, 'date'),
  time: z.string().min(1, 'time'),
  type: z.enum(['consultation', 'checkup', 'surgery', 'emergency']),
})

const appointmentTypes = ['consultation', 'checkup', 'surgery', 'emergency']
const statuses = ['pending', 'confirmed', 'completed', 'cancelled']

const Appointments = () => {
  const { t } = useTranslation()
  const appointments = useStore((s) => s.appointments)
  const patients = useStore((s) => s.patients)
  const doctors = useStore((s) => s.doctors)
  const addAppointment = useStore((s) => s.addAppointment)
  const setAppointmentStatus = useStore((s) => s.setAppointmentStatus)
  const deleteAppointment = useStore((s) => s.deleteAppointment)

  const [modalOpen, setModalOpen] = useState(false)
  const [status, setStatus] = useState('all')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patient: patients[0]?.name ?? '',
      doctor: doctors[0]?.name ?? '',
      date: new Date().toISOString().slice(0, 10),
      time: '09:00',
      type: 'consultation',
    },
  })

  const filtered = useMemo(() => {
    const list = [...appointments].sort(
      (a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`),
    )
    return status === 'all'
      ? list
      : list.filter((a) => a.status === status)
  }, [appointments, status])

  const onSubmit = (data) => {
    addAppointment({ ...data, status: 'pending' })
    setModalOpen(false)
  }

  const openAdd = () => {
    reset({
      patient: patients[0]?.name ?? '',
      doctor: doctors[0]?.name ?? '',
      date: new Date().toISOString().slice(0, 10),
      time: '09:00',
      type: 'consultation',
    })
    setModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm(t('common.deleteConfirm'))) {
      deleteAppointment(id)
    }
  }

  const err = (field) => errors[field]?.message

  return (
    <div className="space-y-4">
      <PageHeader title={t('appointments.title')} subtitle={t('appointments.subtitle')}>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus className="size-4" />
          {t('common.add')}
        </button>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-base-content/60">
          {t('appointments.filterByStatus')}:
        </span>
        <div className="join">
          {['all', ...statuses].map((s) => (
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
                  <th>{t('dashboard.appointmentNo')}</th>
                  <th>{t('appointments.patientName')}</th>
                  <th>{t('appointments.doctorName')}</th>
                  <th>{t('common.date')}</th>
                  <th>{t('dashboard.time')}</th>
                  <th>{t('appointments.type')}</th>
                  <th>{t('common.status')}</th>
                  <th className="text-right">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.id}>
                    <td className="font-medium">#{a.id}</td>
                    <td>{a.patient}</td>
                    <td>{a.doctor}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td>{t(`appointments.${a.type}`)}</td>
                    <td>
                      <select
                        className="select select-bordered select-sm"
                        value={a.status}
                        onChange={(e) => setAppointmentStatus(a.id, e.target.value)}
                        aria-label={t('common.status')}
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {t(`statuses.${s}`)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="text-right">
                      <button
                        className="btn btn-ghost btn-xs text-error"
                        onClick={() => handleDelete(a.id)}
                        aria-label={t('common.delete')}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-8 text-center text-base-content/50"
                    >
                      <CalendarCheck className="mx-auto mb-2 size-8 opacity-40" />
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
        title={t('common.add')}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setModalOpen(false)}>
              {t('common.cancel')}
            </button>
            <button
              className="btn btn-primary"
              form="appointment-form"
              type="submit"
            >
              {t('common.save')}
            </button>
          </>
        }
      >
        <form
          id="appointment-form"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('appointments.patientName')}</span>
            </label>
            <select
              className={`select select-bordered ${err('patient') ? 'select-error' : ''}`}
              {...register('patient')}
            >
              {patients.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('appointments.doctorName')}</span>
            </label>
            <select
              className={`select select-bordered ${err('doctor') ? 'select-error' : ''}`}
              {...register('doctor')}
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} — {t(`specialties.${d.specialty}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('common.date')}</span>
              </label>
              <input
                type="date"
                className={`input input-bordered ${err('date') ? 'input-error' : ''}`}
                {...register('date')}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">{t('dashboard.time')}</span>
              </label>
              <input
                type="time"
                className={`input input-bordered ${err('time') ? 'input-error' : ''}`}
                {...register('time')}
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">{t('appointments.type')}</span>
            </label>
            <select className="select select-bordered" {...register('type')}>
              {appointmentTypes.map((ty) => (
                <option key={ty} value={ty}>
                  {t(`appointments.${ty}`)}
                </option>
              ))}
            </select>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Appointments
