// Bot uchun shifokorlar (saytdagi mockData bilan bir xil)
export const doctors = [
  { id: 1, name: 'Aziz Karimov', specialty: 'cardiologist' },
  { id: 2, name: 'Malika Rahimova', specialty: 'neurologist' },
  { id: 3, name: 'Jasur Toshpo‘latov', specialty: 'surgeon' },
  { id: 4, name: 'Dilnoza Yusupova', specialty: 'pediatrician' },
  { id: 5, name: 'Bekzod Aliyev', specialty: 'dermatologist' },
  { id: 6, name: 'Nigora Sattorova', specialty: 'ophthalmologist' },
  { id: 7, name: 'Otabek Nazarov', specialty: 'orthopedist' },
  { id: 8, name: 'Zarina Ismoilova', specialty: 'therapist' },
]

export const specialtyLabels = {
  cardiologist: 'Kardiolog',
  neurologist: 'Nevrolog',
  surgeon: 'Jarroh',
  pediatrician: 'Pediatr',
  dermatologist: 'Dermatolog',
  ophthalmologist: 'Oftalmolog',
  orthopedist: 'Ortoped',
  therapist: 'Terapevt',
}

export const services = [
  '🫀 Kardiologiya — yurak-qon tomir kasalliklari',
  '🧠 Nevrologiya — asab tizimi',
  '🔪 Jarrohlik — operatsiyalar va reabilitatsiya',
  '👶 Pediatriya — bolalar salomatligi',
  '✨ Dermatologiya — teri kasalliklari',
  '👁️ Oftalmologiya — ko‘z salomatligi',
  '🦴 Ortopediya — suyak va bo‘g‘im',
  '🩺 Terapiya — umumiy tekshiruv va profilaktika',
]

export const timeOptions = ['09:00', '10:30', '12:00', '14:00', '16:00', '17:30']

export const dateOptions = [
  { label: 'Bugun', days: 0 },
  { label: 'Ertaga', days: 1 },
  { label: '+3 kun', days: 3 },
  { label: '+7 kun', days: 7 },
]
