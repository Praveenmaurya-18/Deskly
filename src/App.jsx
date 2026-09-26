import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/public/LandingPage'
import LoginPage from './pages/public/LoginPage'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import Overview from './pages/dashboard/Overview'
import Inquiries from './pages/dashboard/Inquiries'
import Clients from './pages/dashboard/Clients'
import ClientDetail from './pages/dashboard/ClientDetail'
import Projects from './pages/dashboard/Projects'
import Payments from './pages/dashboard/Payments'
import Personal from './pages/dashboard/Personal'
import Settings from './pages/dashboard/Settings'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="inquiries" element={<Inquiries />} />
        <Route path="clients" element={<Clients />} />
        <Route path="clients/:id" element={<ClientDetail />} />
        <Route path="projects" element={<Projects />} />
        <Route path="payments" element={<Payments />} />
        <Route path="personal" element={<Personal />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
