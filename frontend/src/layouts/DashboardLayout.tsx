import { NavLink, Link, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Activity,
  Upload,
  BrainCircuit,
  Wrench,
  History,
  Settings,
  ArrowLeft,
} from 'lucide-react'
import logo from '../assets/logo.png'
import './DashboardLayout.css'

const menus = [
  {
    name: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Machine Monitoring',
    path: '/dashboard/machines',
    icon: Activity,
  },
  {
    name: 'Data Import',
    path: '/dashboard/import',
    icon: Upload,
  },
  {
    name: 'AI Diagnostics',
    path: '/dashboard/diagnostics',
    icon: BrainCircuit,
  },
  {
    name: 'Maintenance',
    path: '/dashboard/maintenance',
    icon: Wrench,
  },
  {
    name: 'Activity History',
    path: '/dashboard/history',
    icon: History,
  },
  {
    name: 'Settings',
    path: '/dashboard/settings',
    icon: Settings,
  },
]

function DashboardLayout() {
  return (
    <div className="workspace-layout">
      <aside className="workspace-sidebar">
        <Link to="/dashboard" className="workspace-brand">
          <img src={logo} alt="" />

          <strong>
            MECHORA<span>.</span>
          </strong>
        </Link>

        <div className="workspace-menu">
          <span className="workspace-menu-label">
            WORKSPACE
          </span>

          {menus.map((menu) => {
            const Icon = menu.icon

            return (
              <NavLink
                key={menu.path}
                to={menu.path}
                end={menu.path === '/dashboard'}
                className="workspace-menu-item"
                aria-label={menu.name}
              >
                <Icon size={20} />
                <span>{menu.name}</span>
              </NavLink>
            )
          })}
        </div>

        <Link to="/" className="workspace-back">
          <ArrowLeft size={19} />
          Back to Website
        </Link>
      </aside>

      <div className="workspace-main">
        <header className="workspace-header">
          <div>
            <h3>MECHORA Workspace</h3>
            <span>Industrial Maintenance System</span>
          </div>

          <div className="workspace-profile">
            <span className="workspace-demo">Demo Mode</span>

            <div className="workspace-avatar">
              M
            </div>
          </div>
        </header>

        <div className="workspace-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout