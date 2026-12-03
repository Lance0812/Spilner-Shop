
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <nav className="navbar navbar-expand-lg bg-warning">
      <div className="container">
        <Link
          className="navbar-brand fw-bold"
          to="/"
          onClick={closeMenu}
        >
          Spilner Bakeshop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/" onClick={closeMenu}>Home</Link>
            <Link className="nav-link" to="/about" onClick={closeMenu}>About</Link>
            <Link className="nav-link" to="/menu" onClick={closeMenu}>Menu</Link>
            <Link className="nav-link" to="/gallery" onClick={closeMenu}>Gallery</Link>
            <Link className="nav-link" to="/reviews" onClick={closeMenu}>Reviews</Link>
            <Link className="nav-link" to="/contact" onClick={closeMenu}>Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
