import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import PatientSidebar from '../components/PatientSidebar'
import Topbar from '../components/Topbar'

const PatientLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-base-100">
      <PatientSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="page-enter flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default PatientLayout
