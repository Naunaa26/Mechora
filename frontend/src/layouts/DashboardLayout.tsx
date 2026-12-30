import { useEffect, useRef, useState } from 'react'
import {
  NavLink,
  Link,
  Outlet,
  useLocation,
} from 'react-router-dom'

import {
  LayoutDashboard,
  Activity,
  UploadCloud,
  BrainCircuit,
  Wrench,
  History,
  Settings,
  ArrowLeft,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  Menu,
  X,
  UserRound,
} from 'lucide-react'

import { onAuthStateChanged } from 'firebase/auth'
import type { User } from 'firebase/auth'

import { auth } from '../services/firebase'
import logo from '../assets/logo.png'

import './DashboardLayout.css'

const navigation = [
  {
    label: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Machine Monitoring',
    path: '/dashboard/machines',
    icon: Activity,
  },
  {
    label: 'Data Import',
    path: '/dashboard/import',
    icon: UploadCloud,
  },
  {
    label: 'AI Diagnostics',
    path: '/dashboard/diagnostics',
    icon: BrainCircuit,
  },
  {
    label: 'Maintenance',
    path: '/dashboard/maintenance',
    icon: Wrench,
  },
  {
    label: 'Activity History',
    path: '/dashboard/history',
    icon: History,
  },
  {
    label: 'Settings',
    path: '/dashboard/settings',
    icon: Settings,
  },
]

function DashboardLayout() {
  const location = useLocation()

  const mobileButton = useRef<HTMLButtonElement>(null)

  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setAuthReady(true)
    })
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        mobileButton.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
    }
  }, [mobileOpen])

  const currentPage =
    navigation.find((item) =>
      item.path === '/dashboard'
        ? location.pathname === item.path
        : location.pathname === item.path ||
          location.pathname.startsWith(`${item.path}/`)
    )?.label || 'Workspace'

  const username =
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'Workspace User'

  const initial = username.charAt(0).toUpperCase()

  return (
    <div
      className={`workspace-layout ${
        collapsed ? 'wl-collapsed' : ''
      } ${mobileOpen ? 'wl-mobile-open' : ''}`}
    >
      {mobileOpen && (
        <button
          className="wl-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className="workspace-sidebar"
        id="workspace-navigation"
        aria-label="Workspace navigation"
      >
        <div className="wl-sidebar-header">
          <Link
            to="/dashboard"
            className="wl-brand"
            onClick={() => setMobileOpen(false)}
          >
            <img src={logo} alt="" />

            <span className="wl-brand-name">
              MECHORA<span>.</span>
            </span>
          </Link>

          <button
            className="wl-mobile-close"
            onClick={() => {
              setMobileOpen(false)
              mobileButton.current?.focus()
            }}
            aria-label="Close menu"
          >
            <X size={23} />
          </button>
        </div>

        <div className="wl-sidebar-line"></div>

        <div className="wl-navigation-label">
          WORKSPACE
        </div>

        <nav className="wl-navigation">
          {navigation.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              title={item.label}
              aria-label={item.label}
              className={({ isActive }) =>
                `wl-nav-link ${isActive ? 'active' : ''}`
              }
              style={{
                animationDelay: `${index * 45}ms`,
              }}
              onClick={() => setMobileOpen(false)}
            >
              <item.icon size={21} />

              <span className="wl-nav-text">
                {item.label}
              </span>

              <ChevronRight
                size={16}
                className="wl-nav-arrow"
              />
            </NavLink>
          ))}
        </nav>

        <div className="wl-sidebar-bottom">
          <div className="wl-sidebar-line"></div>

          <Link
            to="/"
            className="wl-back-link"
            title="Back to Website"
            onClick={() => setMobileOpen(false)}
          >
            <ArrowLeft size={20} />

            <span className="wl-nav-text">
              Back to Website
            </span>
          </Link>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="wl-topbar-left">
            <button
              className="wl-icon-button wl-collapse-button"
              onClick={() => setCollapsed(!collapsed)}
              aria-label={
                collapsed
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
              }
              aria-expanded={!collapsed}
              aria-controls="workspace-navigation"
            >
              {collapsed ? (
                <PanelLeftOpen size={23} />
              ) : (
                <PanelLeftClose size={23} />
              )}
            </button>

            <button
              ref={mobileButton}
              className="wl-icon-button wl-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="workspace-navigation"
            >
              <Menu size={25} />
            </button>

            <div className="wl-topbar-divider"></div>

            <div className="wl-breadcrumb">
              <span>Workspace</span>

              <ChevronRight size={16} />

              <strong>{currentPage}</strong>
            </div>
          </div>

          <div className="wl-topbar-right">
            <Link
              to="/dashboard/settings"
              className="wl-profile"
              title="Account settings"
            >
              <div className="wl-profile-info">
                <strong>{username}</strong>

                <span>
                  {!authReady
                    ? 'Loading account'
                    : user
                      ? 'Authenticated'
                      : 'Not signed in'}
                </span>
              </div>

              <div className="wl-avatar">
                {user ? (
                  initial
                ) : (
                  <UserRound size={20} />
                )}
              </div>
            </Link>
          </div>
        </header>

        <div className="workspace-content">
          <div
            key={location.pathname}
            className="wl-page-transition"
          >
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout