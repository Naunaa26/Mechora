import logo from '../assets/logo.png'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

       <NavLink to="/" className="navbar-logo">
            <img
                src={logo}
                alt=""
                className="navbar-logo-image"
            />

            <div>
                MECHORA<span>.</span>
            </div>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/features">Features</NavLink>
          <NavLink to="/how-it-works">How It Works</NavLink>
          <NavLink to="/team">Our Team</NavLink>
        </nav>

        <NavLink to="/login" className="login-button">
          Login →
        </NavLink>

      </div>
    </header>
  )
}

export default Navbar