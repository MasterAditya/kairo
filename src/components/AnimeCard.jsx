import { Link } from 'react-router-dom'

export default function AnimeCard({ 
  anime, 
  showProgress = false, 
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

  const getBadge = () => {
    if (anime.status === 'coming-soon') return 'COMING SOON'
    if (anime.isNew) return 'NEW'
    if (anime.trending) return 'TRENDING'
    if (anime.featured) return 'FEATURED'
    return null
  }

  const badge = getBadge()

  return (
    <Link to={`/anime/${anime.slug}`} className="kairo-card" onClick={handlePlayClick}>
      <div className="kairo-card-image">
        {showProgress && anime.progress > 0 && (
          <div
            className="kairo-card-progress"
            style={{ width: `${anime.progress}%` }}
          />
        )}
        {showPlay && (
          <div className="kairo-card-play">
            <div className="kairo-card-play-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
        )}
        {showMyList && (
          <button
            className={`kairo-my-list-btn ${inMyList ? 'kairo-my-list-btn-in-list' : ''}`}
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
        {badge && (
          <div className="kairo-card-badge">{badge}</div>
        )}
        {anime.image ? (
          <img 
            src={anime.image} 
            alt={anime.title}
            className="kairo-card-image-img"
            loading="lazy"
          />
        ) : (
          <div className="kairo-card-image-placeholder">
            <svg className="kairo-card-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}
      </div>
      <div className="kairo-card-content">
        <h3 className="kairo-card-title">{anime.title}</h3>
        <div className="kairo-card-meta">
          <span>{anime.genres[0]}</span>
          <span className="kairo-card-meta-separator" />
          <span>{anime.year}</span>
          <span className="kairo-card-meta-separator" />
          <span>{anime.episodes.length} {anime.episodes.length === 1 ? 'Episode' : 'Episodes'}</span>
        </div>
      </div>
    </Link>
  )
}
