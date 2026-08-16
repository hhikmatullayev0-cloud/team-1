import { create } from 'zustand'
import {
  initialDoctors,
  initialPatients,
  initialAppointments,
} from '../data/mockData'

let nextId = 100

const genId = () => {
  nextId += 1
  return nextId
}

const savedTheme = localStorage.getItem('theme') || 'light'
const savedUser = localStorage.getItem('user')
const savedUsers = localStorage.getItem('medicare_users')

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme)
}

applyTheme(savedTheme)

const adminSeed = {
  id: 1,
  name: 'Aziz Karimov',
  email: 'admin@medicare.uz',
  phone: '+998 90 123 45 67',
  password: 'admin123',
  role: 'admin',
  photo: 'https://i.pravatar.cc/400?img=12',
  joined: '2026-01-01',
}

const patientPhotos = [
  'https://i.pravatar.cc/400?img=7',
  'https://i.pravatar.cc/400?img=20',
  'https://i.pravatar.cc/400?img=59',
  'https://i.pravatar.cc/400?img=16',
  'https://i.pravatar.cc/400?img=69',
  'https://i.pravatar.cc/400?img=36',
  'https://i.pravatar.cc/400?img=24',
  'https://i.pravatar.cc/400?img=9',
]

const useStore = create((set, get) => ({
  doctors: initialDoctors,
  patients: initialPatients,
  appointments: initialAppointments,

  // Auth
  users: savedUsers
    ? JSON.parse(savedUsers)
    : [adminSeed],
  user: savedUser ? JSON.parse(savedUser) : null,

  // UI
  theme: savedTheme,
  toast: '',
  assistantOpen: false,

  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', next)
      applyTheme(next)
      return { theme: next }
    }),

  showToast: (msg) => {
    set({ toast: msg })
    setTimeout(() => set({ toast: '' }), 2600)
  },

  openAssistant: () => set({ assistantOpen: true }),
  closeAssistant: () => set({ assistantOpen: false }),

  loginUser: (email, password) => {
    const { users } = get()
    const found = users.find(
      (u) => u.email.toLowerCase() === String(email).toLowerCase(),
    )
    if (!found) return { ok: false, reason: 'not_found' }
    if (found.password !== password)
      return { ok: false, reason: 'wrong_password' }
    localStorage.setItem('user', JSON.stringify(found))
    set({ user: found })
    return { ok: true, user: found }
  },

  registerUser: (data) => {
    const { users } = get()
    const exists = users.some(
      (u) => u.email.toLowerCase() === String(data.email).toLowerCase(),
    )
    if (exists) return { ok: false, reason: 'exists' }
    const newUser = {
      id: genId(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: 'patient',
      photo: patientPhotos[users.length % patientPhotos.length],
      joined: new Date().toISOString().slice(0, 10),
    }
    const nextUsers = [...users, newUser]
    localStorage.setItem('medicare_users', JSON.stringify(nextUsers))
    localStorage.setItem('user', JSON.stringify(newUser))
    set({ users: nextUsers, user: newUser })
    return { ok: true, user: newUser }
  },

  updateProfile: (data) => {
    const { users, user } = get()
    if (!user) return
    const updated = { ...user, ...data }
    const nextUsers = users.map((u) => (u.id === user.id ? updated : u))
    localStorage.setItem('medicare_users', JSON.stringify(nextUsers))
    localStorage.setItem('user', JSON.stringify(updated))
    set({ users: nextUsers, user: updated })
  },

  logout: () => {
    localStorage.removeItem('user')
    set({ user: null })
  },

  // Doctors
  addDoctor: (data) =>
    set((state) => ({
      doctors: [...state.doctors, { id: genId(), ...data }],
    })),

  updateDoctor: (id, data) =>
    set((state) => ({
      doctors: state.doctors.map((d) => (d.id === id ? { ...d, ...data } : d)),
    })),

  deleteDoctor: (id) =>
    set((state) => ({
      doctors: state.doctors.filter((d) => d.id !== id),
    })),

  // Patients
  addPatient: (data) =>
    set((state) => ({
      patients: [...state.patients, { id: genId(), ...data }],
    })),

  updatePatient: (id, data) =>
    set((state) => ({
      patients: state.patients.map((p) =>
        p.id === id ? { ...p, ...data } : p,
      ),
    })),

  deletePatient: (id) =>
    set((state) => ({
      patients: state.patients.filter((p) => p.id !== id),
    })),

  // Appointments
  addAppointment: (data) =>
    set((state) => ({
      appointments: [...state.appointments, { id: genId(), ...data }],
    })),

  setAppointmentStatus: (id, status) =>
    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? { ...a, status } : a,
      ),
    })),

  deleteAppointment: (id) =>
    set((state) => ({
      appointments: state.appointments.filter((a) => a.id !== id),
    })),
}))

export default useStore
