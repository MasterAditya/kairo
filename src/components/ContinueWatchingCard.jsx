import { Link } from 'react-router-dom'

export default function ContinueWatchingCard({ 
  anime, 
  showPlay = false, 
  showMyList = false,
  inMyList = false,
  onPlay,
  onMyListToggle 
}) {
  const handlePlayClick = (e) => {
    e.preventDefault()
    if (onPlay) onPlay(anime)
  }

  const handleMyListClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onMyListToggle) onMyListToggle(anime.id)
  }

  const currentEpisode = anime.episodes.find(ep => ep.number === anime.episode) || anime.episodes[0]

  return (
    <Link to={`/anime/${anime.slug}`} className="kairo-continue-card" onClick={handlePlayClick}>
      <div className="kairo-continue-card-visual">
        {anime.hero ? (
          <img 
            src={anime.hero} 
            alt={anime.title}
            className="kairo-continue-card-image"
            loading="lazy"
          />
        ) : anime.image ? (
          <img 
            src={anime.image} 
            alt={anime.title}
            className="kairo-continue-card-image"
            loading="lazy"
          />
        ) : (
          <div className="kairo-continue-card-placeholder">
            <svg className="kairo-card-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}
        <div className="kairo-continue-card-scrim" />
        {showPlay && (
          <div className="kairo-continue-card-play">
            <div className="kairo-card-play-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
        )}
        {showMyList && (
          <button
            className={`kairo-my-list-btn kairo-my-list-btn-continue ${inMyList ? 'kairo-my-list-btn-in-list' : ''}`}
            onClick={handleMyListClick}
            aria-label={inMyList ? 'Remove from My List' : 'Add to My List'}
            type="button"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {inMyList ? (
                <path d="M18 6 6 18" />
              ) : (
                <path d="M12 5v14M5 12h14" />
              )}
            </svg>
          </button>
        )}
        <div className="kairo-continue-card-progress-bar">
          <div 
            className="kairo-continue-card-progress-fill"
            style={{ width: `${anime.progress}%` }}
          />
        </div>
      </div>
      <div className="kairo-continue-card-content">
        <h3 className="kairo-continue-card-title">{anime.title}</h3>
        <div className="kairo-continue-card-episode">
          <span className="kairo-continue-card-season">S1</span>
          <span className="kairo-continue-card-separator">·</span>
          <span className="kairo-continue-card-episode-number">Episode {currentEpisode.number}</span>
          <span className="kairo-continue-card-separator">·</span>
          <span className="kairo-continue-card-episode-title">{currentEpisode.title}</span>
        </div>
      </div>
    </Link>
  )
}