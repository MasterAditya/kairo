import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="kairo-footer">
      <div className="kairo-shell">
        <div className="kairo-footer-content">
          <div className="kairo-footer-brand">
            <h2 className="kairo-footer-title">KAIRO</h2>
            <p className="kairo-footer-tagline">Fictional demonstration platform</p>
          </div>
          
          <nav className="kairo-footer-nav">
            <div className="kairo-footer-nav-section">
              <h3 className="kairo-footer-nav-title">Browse</h3>
              <ul className="kairo-footer-nav-list">
                <li><Link to="/browse" className="kairo-footer-nav-link">Browse All</Link></li>
                <li><Link to="/discover" className="kairo-footer-nav-link">Discover</Link></li>
                <li><Link to="/genres" className="kairo-footer-nav-link">Genres</Link></li>
              </ul>
            </div>
            
            <div className="kairo-footer-nav-section">
              <h3 className="kairo-footer-nav-title">Personal</h3>
              <ul className="kairo-footer-nav-list">
                <li><Link to="/my-list" className="kairo-footer-nav-link">My List</Link></li>
                <li><Link to="/search" className="kairo-footer-nav-link">Search</Link></li>
              </ul>
            </div>
            
            <div className="kairo-footer-nav-section">
              <h3 className="kairo-footer-nav-title">About</h3>
              <ul className="kairo-footer-nav-list">
                <li><span className="kairo-footer-nav-text">Frontend Challenge Project</span></li>
                <li><span className="kairo-footer-nav-text">Premium Anime Streaming UI</span></li>
              </ul>
            </div>
          </nav>
        </div>
        
        <div className="kairo-footer-bottom">
          <p className="kairo-footer-copyright">© 2026 KAIRO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
