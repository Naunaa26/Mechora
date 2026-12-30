import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/public/Home'
import About from './pages/public/About'
import Features from './pages/public/Features'
import HowItWorks from './pages/public/HowItWorks'
import Team from './pages/public/Team'
import Login from './pages/public/Login'

import Dashboard from './pages/dashboard/Dashboard'
import MachineMonitoring from './pages/dashboard/MachineMonitoring'
import DataImport from './pages/dashboard/DataImport'
import Diagnostics from './pages/dashboard/Diagnostics'
import Maintenance from './pages/dashboard/Maintenance'
import ActivityHistory from './pages/dashboard/ActivityHistory';
import Settings from './pages/dashboard/Settings'
import DashboardLayout from './layouts/DashboardLayout'

import './Theme.css'

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/team" element={<Team />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          <Route
            path="machines"
            element={<MachineMonitoring />}
          />

          <Route
            path="import"
            element={<DataImport />}
          />

          <Route
            path="diagnostics"
            element={<Diagnostics />}
          />

          <Route
            path="maintenance"
            element={<Maintenance />}
          />

          <Route
            path="history"
            element={<ActivityHistory />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App