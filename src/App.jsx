import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useStore from './store/useStore'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import PatientLayout from './layouts/PatientLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Doctors from './pages/Doctors'
import Patients from './pages/Patients'
import Appointments from './pages/Appointments'
import Settings from './pages/Settings'
import Home from './pages/site/Home'
import Services from './pages/site/Services'
import PublicDoctors from './pages/site/PublicDoctors'
import Contact from './pages/site/Contact'
import PatientDashboard from './pages/patient/PatientDashboard'
import MyAppointments from './pages/patient/MyAppointments'
import AiAssistant from './components/AiAssistant'
import Toast from './components/Toast'

const Protected = ({ children }) => {
  const user = useStore((s) => s.user)
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'admin') return <Navigate to="/kabinet" replace />
  return children
}

const PatientOnly = ({ children }) => {
  const user = useStore((s) => s.user)
  if (!user) return <Navigate to="/login" replace />
  if (user.role === 'admin') return <Navigate to="/panel" replace />
  return children
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/xizmatlar" element={<Services />} />
          <Route path="/shifokorlar" element={<PublicDoctors />} />
          <Route path="/kontakt" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Patient cabinet */}
        <Route
          path="/kabinet"
          element={
            <PatientOnly>
              <PatientLayout />
            </PatientOnly>
          }
        >
          <Route index element={<PatientDashboard />} />
          <Route path="qabullarim" element={<MyAppointments />} />
          <Route path="sozlamalar" element={<Settings />} />
        </Route>

        {/* Admin panel */}
        <Route
          path="/panel"
          element={
            <Protected>
              <AdminLayout />
            </Protected>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="shifokorlar" element={<Doctors />} />
          <Route path="bemorlar" element={<Patients />} />
          <Route path="qabullar" element={<Appointments />} />
          <Route path="sozlamalar" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global widgets */}
      <AiAssistant />
      <Toast />
    </BrowserRouter>
  )
}

export default App
