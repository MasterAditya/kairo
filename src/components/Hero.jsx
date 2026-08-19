import { anime } from '../data/anime.js'

export default function Hero({ onPlay }) {
  const featuredAnime = anime.find(a => a.featured) || anime[0]

  return (
    <section className="kairo-hero">
      <div className="kairo-hero-visual">
        {featuredAnime.hero ? (
          <img 
            src={featuredAnime.hero} 
            alt="" 
            className="kairo-hero-image"
            loading="eager"
          />
        ) : (
          <>
            <div className="kairo-hero-wash" />
            <div className="kairo-hero-horizon" />
            <div className="kairo-hero-eclipse" />
          </>
        )}
        <div className="kairo-hero-scrim" />
        <div className="kairo-hero-bottom-gradient" />
      </div>

      <div className="kairo-hero-content">
        <div className="kairo-shell">
          <p className="kairo-hero-genre">{featuredAnime.genres[0]}</p>
          <h1 className="kairo-hero-title">{featuredAnime.title}</h1>
          <p className="kairo-hero-tagline">{featuredAnime.tagline}</p>
          <p className="kairo-hero-synopsis">{featuredAnime.synopsis}</p>
          <div className="kairo-hero-meta">
            <span>{featuredAnime.year}</span>
            <span className="kairo-hero-meta-separator" />
            <span>{featuredAnime.language}</span>
            <span className="kairo-hero-meta-separator" />
            <span>{featuredAnime.episodes.length} Episodes</span>
            <span className="kairo-hero-meta-separator" />
            <span className="kairo-hero-status">{featuredAnime.status === 'coming-soon' ? 'Coming Soon' : 'Available'}</span>
          </div>
          <div className="kairo-hero-actions">
            {featuredAnime.status === 'coming-soon' ? (
              <>
                <button 
                  className="kairo-btn kairo-btn-primary"
                  type="button"
                >
                  Notify Me
                </button>
                <button 
                  className="kairo-btn kairo-btn-secondary"
                  type="button"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                  Add to List
                </button>
              </>
            ) : (
              <>
                <button 
                  className="kairo-btn kairo-btn-primary kairo-hero-play-btn"
                  onClick={() => onPlay(featuredAnime)}
                  type="button"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                  Watch Now
                </button>
                <button 
                  className="kairo-btn kairo-btn-secondary"
                  type="button"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                  Add to List
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
