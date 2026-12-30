import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import type { User } from 'firebase/auth'

import {
  UserRound,
  ShieldCheck,
  Database,
  Monitor,
  LogOut,
  Mail,
  CheckCircle2,
} from 'lucide-react'

import { auth } from '../../services/firebase'
import { recordActivity } from '../../services/activityData'

import './Settings.css'

function Settings() {
  const navigate = useNavigate()

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const displayName =
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'Workspace User'

  const initial = displayName.charAt(0).toUpperCase()

  const signInMethod = user?.providerData.some(
    (provider) => provider.providerId === 'password'
  )
    ? 'Email / Password'
    : 'Other provider'

  async function handleLogout() {
    setLoggingOut(true)
    setError('')

    try {
      await signOut(auth)

      recordActivity(
        'Authentication',
        'User Signed Out',
        'The current workspace session was ended.'
      )

      navigate('/login', { replace: true })
    } catch {
      setError('Unable to sign out. Please try again.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <main className="st-page">
      <div className="st-heading">
        <h1>Settings</h1>

        <p>
          Manage your account and workspace information.
        </p>
      </div>

      <div className="st-grid">
        <section className="st-card">
          <div className="st-card-heading">
            <UserRound size={23} />
            <h2>Account Profile</h2>
          </div>

          {loading ? (
            <p className="st-muted">
              Loading account information...
            </p>
          ) : (
            <>
              <div className="st-profile">
                <div className="st-avatar">
                  {initial}
                </div>

                <div className="st-profile-content">
                  <h3>{displayName}</h3>

                  <p>
                    {user?.email || 'Not signed in'}
                  </p>

                  <span
                    className={`st-status ${user ? 'active' : 'inactive'}`}
                  >
                    {user && <CheckCircle2 size={14} />}

                    {user
                      ? 'Authenticated'
                      : 'Signed Out'}
                  </span>
                </div>
              </div>

              <div className="st-information">
                <div className="st-info-row">
                  <span>
                    <Mail size={17} />
                    Email Address
                  </span>

                  <strong>
                    {user?.email || '-'}
                  </strong>
                </div>

                <div className="st-info-row">
                  <span>
                    <ShieldCheck size={17} />
                    Authentication
                  </span>

                  <strong>Firebase</strong>
                </div>

                <div className="st-info-row">
                  <span>
                    <UserRound size={17} />
                    Sign-in Method
                  </span>

                  <strong>
                    {user ? signInMethod : '-'}
                  </strong>
                </div>
              </div>
            </>
          )}
        </section>

        <section className="st-card">
          <div className="st-card-heading">
            <Monitor size={23} />
            <h2>Workspace Information</h2>
          </div>

          <div className="st-information">
            <div className="st-info-row">
              <span>Application</span>
              <strong>MECHORA</strong>
            </div>

            <div className="st-info-row">
              <span>Version</span>
              <strong>1.0.0 Prototype</strong>
            </div>

            <div className="st-info-row">
              <span>Environment</span>

              <strong className="st-cyan">
                Simulation Mode
              </strong>
            </div>

            <div className="st-info-row">
              <span>
                <Database size={17} />
                Data Storage
              </span>

              <strong>Local Storage</strong>
            </div>

            <div className="st-info-row">
              <span>AI Engine</span>

              <strong>
                Frontend Simulation
              </strong>
            </div>

            <div className="st-info-row">
              <span>Backend</span>

              <strong className="st-yellow">
                In Development
              </strong>
            </div>
          </div>
        </section>

        <section className="st-card st-security-card">
          <div className="st-card-heading">
            <ShieldCheck size={23} />
            <h2>Account Session</h2>
          </div>

          <p className="st-description">
            Manage your current MECHORA workspace session.
            Signing out will end your Firebase authentication session.
          </p>

          {error && (
            <div className="st-error" role="alert">
              {error}
            </div>
          )}

          {user ? (
            <button
              className="st-logout-button"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={19} />

              {loggingOut
                ? 'Signing Out...'
                : 'Sign Out'}
            </button>
          ) : (
            !loading && (
              <Link
                className="st-login-button"
                to="/login"
              >
                Go to Login
              </Link>
            )
          )}
        </section>
      </div>
    </main>
  )
}

export default Settings