import { Outlet, useLocation } from 'react-router-dom'
import PublicNavbar from '../components/site/PublicNavbar'
import PublicFooter from '../components/site/PublicFooter'

const PublicLayout = () => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <PublicNavbar />
      <main>
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}

export default PublicLayout
