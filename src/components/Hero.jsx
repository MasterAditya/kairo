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
      </div>

      <div className="kairo-hero-copy">
        <p className="kairo-meta">Featured</p>
        <h1 className="kairo-hero-title">{featuredAnime.title.toUpperCase()}</h1>
        <p className="kairo-hero-tagline">{featuredAnime.tagline}</p>
        <p className="kairo-meta">
          {featuredAnime.genres.join(' · ')} · {featuredAnime.year} · {featuredAnime.episodes.length} Episodes
        </p>
        <div className="kairo-hero-actions">
          <button 
            className="kairo-btn kairo-btn-primary" 
            type="button"
            onClick={() => onPlay(featuredAnime)}
          >
            Start Watching
          </button>
        </div>
      </div>
    </section>
  )
}
