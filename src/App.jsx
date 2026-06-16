import { useEffect, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useThemeStore } from './store/useThemeStore'
import DashboardLayout from './layouts/DashboardLayout'
import PageLoader from './components/ui/PageLoader'

const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'))
const Metrics = lazy(() => import('./pages/Metrics/Metrics'))
const Posts = lazy(() => import('./pages/Posts/Posts'))
const Calendar = lazy(() => import('./pages/Calendar/Calendar'))
const Messages = lazy(() => import('./pages/Messages/Messages'))
const Settings = lazy(() => import('./pages/Settings/Settings'))
const Campaigns = lazy(() => import('./pages/Workspace/Campaigns'))
const Audience = lazy(() => import('./pages/Workspace/Audience'))
const Reports = lazy(() => import('./pages/Workspace/Reports'))

function App() {
  const { isDarkMode } = useThemeStore()

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="metrics" element={<Metrics />} />
            <Route path="posts" element={<Posts />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
            <Route path="campaigns" element={<Campaigns />} />
            <Route path="audience" element={<Audience />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
