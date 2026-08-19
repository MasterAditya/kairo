import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ searchQuery, onSearchChange, onMyListClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="kairo-header">
      <div className="kairo-header-bar">
        <Link to="/" className="kairo-wordmark">
          KAIRO
        </Link>

        <nav className="kairo-nav-desktop">
          <Link to="/" className="kairo-nav-link">Browse</Link>
          <Link to="/" className="kairo-nav-link">Discover</Link>
          <Link to="/" className="kairo-nav-link">Genres</Link>
          <div className="kairo-search-container">
            <svg className="kairo-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              className="kairo-search-input"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search anime"
            />
          </div>
          <button 
            className="kairo-nav-link"
            onClick={onMyListClick}
            type="button"
          >
            My List
          </button>
        </nav>

        <div className="kairo-nav-mobile">
          <button
            className="kairo-icon-btn"
            aria-label="Search"
            type="button"
            onClick={() => document.getElementById('mobile-search')?.focus()}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button
            className="kairo-icon-btn"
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
          <div className="kairo-search-container" style={{ marginBottom: '0.5rem', width: '100%' }}>
            <svg className="kairo-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="mobile-search"
              type="text"
              className="kairo-search-input"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search anime"
            />
          </div>
          <Link to="/" className="kairo-nav-link kairo-mobile-link">Browse</Link>
          <Link to="/" className="kairo-nav-link kairo-mobile-link">Discover</Link>
          <Link to="/" className="kairo-nav-link kairo-mobile-link">Genres</Link>
          <button
            className="kairo-nav-link kairo-mobile-link"
            onClick={onMyListClick}
            type="button"
          >
            My List
          </button>
        </nav>
      )}
    </header>
  )
}
