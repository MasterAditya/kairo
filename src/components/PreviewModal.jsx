import { Link } from 'react-router-dom'

export default function PreviewModal({ anime, onClose }) {
  if (!anime) return null

  return (
    <div className="kairo-modal-overlay" onClick={onClose}>
      <div 
        className="kairo-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          className="kairo-modal-close"
          onClick={onClose}
          aria-label="Close"
          type="button"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        
        <div className="kairo-modal-content">
          <div className="kairo-modal-image">
            {anime.image ? (
              <img 
                src={anime.image} 
                alt={anime.title}
                className="kairo-modal-image-img"
              />
            ) : (
              <div className="kairo-modal-image-placeholder">
                <svg className="kairo-card-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            )}
          </div>
          
          <div className="kairo-modal-details">
            <h2 id="modal-title" className="kairo-modal-title">{anime.title}</h2>
            <p className="kairo-modal-meta">
              {anime.genres.join(' · ')} · {anime.year} · {anime.language}
            </p>
            {anime.episode && (
              <p className="kairo-modal-episode">Episode {anime.episode}</p>
            )}
            <p className="kairo-modal-description">{anime.tagline}</p>
            
            <div className="kairo-modal-status">
              <p className="kairo-modal-status-text">Coming Soon</p>
              <p className="kairo-modal-status-sub">Full streaming experience in development</p>
            </div>

            <div className="kairo-modal-actions">
              <Link 
                to={`/anime/${anime.slug}`}
                className="kairo-btn kairo-btn-primary"
                onClick={onClose}
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
