import { useEffect, useState } from 'react'
import BrandMark from './BrandMark.jsx'
import { Link } from 'react-router-dom'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeMenu()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header ref-header">
      <div className="container nav-wrap">
        <div className="ref-header-brand">
          <BrandMark homeHref="/" />
          <span>YOUR BRAND, OUR REACH.</span>
        </div>
        <div className="ref-header-controls">
          <a href="tel:+918446807929">+91 84468 07929</a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span />
          </button>
        </div>
        <nav
          className={`main-nav ref-main-nav${menuOpen ? ' nav-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <Link to="/#home" onClick={closeMenu}>Home</Link>
          <Link to="/#about" onClick={closeMenu}>About Us</Link>
          <Link to="/#services" onClick={closeMenu}>Our Services</Link>
          <Link to="/#work" onClick={closeMenu}>Our Work</Link>
          <Link to="/#industries" onClick={closeMenu}>Industries We Serve</Link>
          <Link to="/#network" onClick={closeMenu}>Maharashtra Network</Link>
          <Link to="/#contact" onClick={closeMenu}>Contact Us</Link>
        </nav>
      </div>
    </header>
  )
}
