import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../services/firebase'
import './Login.css'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (loading) return

    setMessage('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      )

      navigate('/dashboard', { replace: true })
    } catch {
      setMessage('Login failed. Check your email and password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-container">
        <div className="login-visual">
          <div className="login-visual-content">
            <Link to="/" className="login-brand">
              MECHORA<span>.</span>
            </Link>

            <h1>
              Intelligence
              <br />
              Meets <span>Industry.</span>
            </h1>

            <p>
              Monitor, analyze, and manage industrial
              maintenance through human and AI collaboration.
            </p>
          </div>

          <div className="login-machine"></div>
        </div>

        <div className="login-form-wrapper">
          <div className="login-form-content">
            <span className="section-label">
              MECHORA WORKSPACE
            </span>

            <h2>Welcome Back.</h2>

            <p className="login-description">
              Sign in to access your workspace.
            </p>

            <form className="login-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  disabled={loading}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Password
                </label>

                <div className="password-input">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    disabled={loading}
                    required
                  />

                  <button
                    type="button"
                    aria-pressed={showPassword}
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {message && (
                <p className="login-message" role="alert">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="sign-in-button"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In →'}
              </button>
            </form>

            <Link to="/" className="back-home">
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login