import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { anime, getAnimeBySlug } from '../data/anime.js'
import Navbar from './Navbar.jsx'
import PreviewModal from './PreviewModal.jsx'
import ContentRow from './ContentRow.jsx'
import Footer from './Footer.jsx'

export default function AnimeDetailPage({ myList, setMyList, searchQuery, setSearchQuery }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [previewAnime, setPreviewAnime] = useState(null)
  
  const currentAnime = getAnimeBySlug(slug)

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && previewAnime) {
        setPreviewAnime(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [previewAnime])

  if (!currentAnime) {
    return (
      <div className="kairo-page">
        <Navbar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMyListClick={() => {}}
        />
        <main className="kairo-shell">
          <div className="kairo-empty-state">
            <p className="kairo-empty-state-title">Story Not Found</p>
            <p className="kairo-empty-state-text">This story does not exist in the KAIRO library.</p>
            <Link to="/" className="kairo-btn kairo-btn-primary" style={{ marginTop: '1.5rem' }}>
              Return Home
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const handlePlay = (animeItem) => {
    setPreviewAnime(animeItem)
  }

  const handleMyListToggle = (animeId) => {
    setMyList((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(animeId)) {
        newSet.delete(animeId)
      } else {
        newSet.add(animeId)
      }
      return newSet
    })
  }

  const inMyList = myList.has(currentAnime.id)

  // Get recommendations based on shared genres
  const recommendations = anime.filter(item => 
    item.id !== currentAnime.id && 
    item.genres.some(genre => currentAnime.genres.includes(genre))
  ).slice(0, 6)

  const mainGenre = currentAnime.genres[0]

  return (
    <div className="kairo-page">
      <Navbar 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMyListClick={() => navigate('/')}
      />
      <main>
        {/* Hero Section */}
        <section className="kairo-detail-hero">
          <div className="kairo-detail-hero-visual">
            {currentAnime.hero ? (
              <img 
                src={currentAnime.hero} 
                alt="" 
                className="kairo-detail-hero-image"
                loading="eager"
              />
            ) : currentAnime.image ? (
              <img 
                src={currentAnime.image} 
                alt="" 
                className="kairo-detail-hero-image"
                loading="eager"
              />
            ) : (
              <div className="kairo-detail-hero-image-placeholder">
                <svg className="kairo-card-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            )}
            <div className="kairo-detail-hero-scrim" />
          </div>
          
          <div className="kairo-detail-hero-content">
            <div className="kairo-shell">
              <p className="kairo-meta">{mainGenre}</p>
              <h1 className="kairo-detail-title">{currentAnime.title}</h1>
              <p className="kairo-detail-tagline">{currentAnime.tagline}</p>
              <div className="kairo-detail-meta">
                <span>{currentAnime.year}</span>
                <span className="kairo-card-meta-separator" />
                <span>{currentAnime.language}</span>
                <span className="kairo-card-meta-separator" />
                <span>{currentAnime.episodes.length} Episodes</span>
                <span className="kairo-card-meta-separator" />
                <span className="kairo-detail-status">Coming Soon</span>
              </div>
              <div className="kairo-detail-actions">
                <button 
                  className="kairo-btn kairo-btn-primary"
                  onClick={() => handlePlay(currentAnime)}
                  type="button"
                >
                  Start Watching
                </button>
                <button
                  className={`kairo-btn ${inMyList ? 'kairo-btn-my-list-active' : 'kairo-btn-secondary'}`}
                  onClick={() => handleMyListToggle(currentAnime.id)}
                  type="button"
                >
                  {inMyList ? 'In My List' : 'Add to My List'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="kairo-section">
          <div className="kairo-shell">
            <h2 className="kairo-section-title">About</h2>
            <div className="kairo-detail-synopsis">
              {currentAnime.synopsis.split('\n\n').map((paragraph, index) => (
                <p key={index} className="kairo-synopsis-paragraph">{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Episodes Section */}
        <section className="kairo-section">
          <div className="kairo-shell">
            <h2 className="kairo-section-title">Episodes</h2>
            <div className="kairo-episodes-list">
              {currentAnime.episodes.map((episode) => (
                <div key={episode.number} className="kairo-episode-item">
                  <div className="kairo-episode-number">{episode.number}</div>
                  <div className="kairo-episode-info">
                    <h3 className="kairo-episode-title">{episode.title}</h3>
                    <p className="kairo-episode-status">Coming Soon</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* More Like This Section */}
        {recommendations.length > 0 && (
          <section className="kairo-section">
            <div className="kairo-shell">
              <ContentRow
                title="More Like This"
                animeList={recommendations}
                showProgress={false}
                showPlay={true}
                showMyList={true}
                myList={myList}
                onPlay={handlePlay}
                onMyListToggle={handleMyListToggle}
              />
            </div>
          </section>
        )}
      </main>

      <Footer />

      {previewAnime && (
        <PreviewModal 
          anime={previewAnime} 
          onClose={() => setPreviewAnime(null)} 
        />
      )}
    </div>
  )
}
