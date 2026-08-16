export const initialDoctors = [
  { id: 1, name: 'Aziz Karimov', specialty: 'cardiologist', experience: 15, rating: 4.9, patients: 320, status: 'available', photo: 'https://i.pravatar.cc/400?img=12' },
  { id: 2, name: 'Malika Rahimova', specialty: 'neurologist', experience: 12, rating: 4.8, patients: 280, status: 'busy', photo: 'https://i.pravatar.cc/400?img=47' },
  { id: 3, name: 'Jasur Toshpo‘latov', specialty: 'surgeon', experience: 20, rating: 5.0, patients: 410, status: 'available', photo: 'https://i.pravatar.cc/400?img=53' },
  { id: 4, name: 'Dilnoza Yusupova', specialty: 'pediatrician', experience: 9, rating: 4.7, patients: 350, status: 'busy', photo: 'https://i.pravatar.cc/400?img=44' },
  { id: 5, name: 'Bekzod Aliyev', specialty: 'dermatologist', experience: 7, rating: 4.6, patients: 190, status: 'onLeave', photo: 'https://i.pravatar.cc/400?img=33' },
  { id: 6, name: 'Nigora Sattorova', specialty: 'ophthalmologist', experience: 14, rating: 4.9, patients: 300, status: 'available', photo: 'https://i.pravatar.cc/400?img=41' },
  { id: 7, name: 'Otabek Nazarov', specialty: 'orthopedist', experience: 11, rating: 4.7, patients: 240, status: 'busy', photo: 'https://i.pravatar.cc/400?img=67' },
  { id: 8, name: 'Zarina Ismoilova', specialty: 'therapist', experience: 8, rating: 4.8, patients: 270, status: 'available', photo: 'https://i.pravatar.cc/400?img=26' },
]

export const initialPatients = [
  { id: 1, name: 'Akmal Tursunov', age: 45, gender: 'male', phone: '+998 90 123 45 67', diagnosis: 'Gipertoniya', status: 'inTreatment', lastVisit: '2026-08-14', photo: 'https://i.pravatar.cc/400?img=7' },
  { id: 2, name: 'Gulnora Saidova', age: 32, gender: 'female', phone: '+998 91 234 56 78', diagnosis: 'Migren', status: 'recovered', lastVisit: '2026-08-12', photo: 'https://i.pravatar.cc/400?img=20' },
  { id: 3, name: 'Rustam Xolmatov', age: 58, gender: 'male', phone: '+998 93 345 67 89', diagnosis: 'Qandli diabet', status: 'inTreatment', lastVisit: '2026-08-11', photo: 'https://i.pravatar.cc/400?img=59' },
  { id: 4, name: 'Lola Qodirova', age: 27, gender: 'female', phone: '+998 94 456 78 90', diagnosis: 'Bronxit', status: 'recovered', lastVisit: '2026-08-10', photo: 'https://i.pravatar.cc/400?img=16' },
  { id: 5, name: 'Sherzod Umarov', age: 63, gender: 'male', phone: '+998 95 567 89 01', diagnosis: 'Yurak ishemiyasi', status: 'critical', lastVisit: '2026-08-15', photo: 'https://i.pravatar.cc/400?img=69' },
  { id: 6, name: 'Madina Ergasheva', age: 29, gender: 'female', phone: '+998 97 678 90 12', diagnosis: 'Anemiya', status: 'inTreatment', lastVisit: '2026-08-09', photo: 'https://i.pravatar.cc/400?img=36' },
  { id: 7, name: 'Farrux Abdullayev', age: 51, gender: 'male', phone: '+998 98 789 01 23', diagnosis: 'Artrit', status: 'inTreatment', lastVisit: '2026-08-08', photo: 'https://i.pravatar.cc/400?img=24' },
  { id: 8, name: 'Nilufar Tosheva', age: 24, gender: 'female', phone: '+998 99 890 12 34', diagnosis: 'Allergiya', status: 'recovered', lastVisit: '2026-08-07', photo: 'https://i.pravatar.cc/400?img=9' },
]

export const initialAppointments = [
  { id: 1001, patient: 'Akmal Tursunov', doctor: 'Aziz Karimov', date: '2026-08-15', time: '09:00', type: 'checkup', status: 'confirmed' },
  { id: 1002, patient: 'Gulnora Saidova', doctor: 'Malika Rahimova', date: '2026-08-15', time: '10:30', type: 'consultation', status: 'completed' },
  { id: 1003, patient: 'Rustam Xolmatov', doctor: 'Zarina Ismoilova', date: '2026-08-15', time: '11:00', type: 'checkup', status: 'pending' },
  { id: 1004, patient: 'Lola Qodirova', doctor: 'Dilnoza Yusupova', date: '2026-08-14', time: '09:30', type: 'consultation', status: 'completed' },
  { id: 1005, patient: 'Sherzod Umarov', doctor: 'Jasur Toshpo‘latov', date: '2026-08-14', time: '14:00', type: 'surgery', status: 'confirmed' },
  { id: 1006, patient: 'Madina Ergasheva', doctor: 'Zarina Ismoilova', date: '2026-08-14', time: '15:30', type: 'consultation', status: 'cancelled' },
  { id: 1007, patient: 'Farrux Abdullayev', doctor: 'Otabek Nazarov', date: '2026-08-13', time: '10:00', type: 'checkup', status: 'completed' },
  { id: 1008, patient: 'Nilufar Tosheva', doctor: 'Bekzod Aliyev', date: '2026-08-13', time: '12:00', type: 'consultation', status: 'completed' },
  { id: 1009, patient: 'Akmal Tursunov', doctor: 'Nigora Sattorova', date: '2026-08-12', time: '09:00', type: 'emergency', status: 'completed' },
  { id: 1010, patient: 'Gulnora Saidova', doctor: 'Malika Rahimova', date: '2026-08-12', time: '16:00', type: 'checkup', status: 'confirmed' },
]

// Months are stored as numbers (0-11) and formatted per language in the UI
export const appointmentsByMonth = [
  { month: 0, appointments: 42 },
  { month: 1, appointments: 58 },
  { month: 2, appointments: 51 },
  { month: 3, appointments: 73 },
  { month: 4, appointments: 66 },
  { month: 5, appointments: 82 },
  { month: 6, appointments: 74 },
  { month: 7, appointments: 95 },
  { month: 8, appointments: 88 },
  { month: 9, appointments: 101 },
  { month: 10, appointments: 97 },
  { month: 11, appointments: 118 },
]

export const revenueByMonth = [
  { month: 0, revenue: 12000000 },
  { month: 1, revenue: 15800000 },
  { month: 2, revenue: 13200000 },
  { month: 3, revenue: 18900000 },
  { month: 4, revenue: 17400000 },
  { month: 5, revenue: 22100000 },
  { month: 6, revenue: 19800000 },
  { month: 7, revenue: 24600000 },
  { month: 8, revenue: 23200000 },
  { month: 9, revenue: 27500000 },
  { month: 10, revenue: 26300000 },
  { month: 11, revenue: 31200000 },
]

export const specialties = [
  'cardiologist',
  'neurologist',
  'surgeon',
  'pediatrician',
  'dermatologist',
  'ophthalmologist',
  'orthopedist',
  'therapist',
]
