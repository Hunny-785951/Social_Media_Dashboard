import { Outlet } from 'react-router-dom'
import Sidebar from '../components/sidebar/Sidebar'
import Topbar from '../components/topbar/Topbar'

const DashboardLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-transparent">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
