import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { brand } from '../config/brand.js'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    if (path === '/genres') {
      return location.pathname.startsWith('/genres')
    }
    return location.pathname === path
  }

  const handleSearchClick = () => {
    setSearchOpen(true)
  }

  const closeSearch = () => {
    setSearchOpen(false)
  }

  return (
    <>
      <header className={`kairo-header ${scrolled ? 'kairo-header-scrolled' : ''}`}>
        <div className="kairo-header-bar">
          <Link to="/" className="kairo-wordmark">
            {brand.name}
          </Link>

          <nav className="kairo-nav-desktop">
            <Link to="/" className={`kairo-nav-link ${isActive('/') ? 'kairo-nav-link-active' : ''}`}>Home</Link>
            <Link to="/browse" className={`kairo-nav-link ${isActive('/browse') ? 'kairo-nav-link-active' : ''}`}>Browse</Link>
            <Link to="/discover" className={`kairo-nav-link ${isActive('/discover') ? 'kairo-nav-link-active' : ''}`}>Discover</Link>
            <Link to="/genres" className={`kairo-nav-link ${isActive('/genres') ? 'kairo-nav-link-active' : ''}`}>Genres</Link>
          </nav>

          <div className="kairo-nav-actions">
            <button
              className="kairo-icon-btn"
              onClick={handleSearchClick}
              aria-label="Search"
              type="button"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <Link to="/my-list" className={`kairo-icon-btn ${isActive('/my-list') ? 'kairo-icon-btn-active' : ''}`} aria-label="My List">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </Link>
            <button
              className="kairo-icon-btn kairo-mobile-menu-btn"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="kairo-mobile-panel">
            <Link to="/" className="kairo-nav-link kairo-mobile-link">Home</Link>
            <Link to="/browse" className="kairo-nav-link kairo-mobile-link">Browse</Link>
            <Link to="/discover" className="kairo-nav-link kairo-mobile-link">Discover</Link>
            <Link to="/genres" className="kairo-nav-link kairo-mobile-link">Genres</Link>
            <Link to="/search" className="kairo-nav-link kairo-mobile-link">Search</Link>
            <Link to="/my-list" className="kairo-nav-link kairo-mobile-link">My List</Link>
          </nav>
        )}
      </header>

      {searchOpen && (
        <div className="kairo-search-overlay" onClick={closeSearch}>
          <div className="kairo-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kairo-search-input-wrapper">
              <svg className="kairo-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                className="kairo-search-input"
                placeholder="Search anime..."
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Escape') closeSearch()
                  if (e.key === 'Enter') {
                    const query = e.target.value.trim()
                    if (query) {
                      navigate(`/search?q=${encodeURIComponent(query)}`)
                      closeSearch()
                    }
                  }
                }}
              />
              <button
                className="kairo-search-close"
                onClick={closeSearch}
                aria-label="Close search"
                type="button"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
