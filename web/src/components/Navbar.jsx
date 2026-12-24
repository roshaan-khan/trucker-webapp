import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="truck-navbar">
      <div className="truck-navbar-container">
        <a href="/" className="truck-navbar-logo">
          <span className="truck-logo-euro">EURO</span>
          <span className="truck-logo-name"><span>TRUCK</span><small>SERVICE</small></span>
        </a>

        <button
          className="truck-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`truck-navbar-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="/" onClick={() => setMenuOpen(false)}>
            Bookings
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
