import { useState, useMemo, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import ContentRow from '../components/ContentRow.jsx'
import PreviewModal from '../components/PreviewModal.jsx'
import Footer from '../components/Footer.jsx'
import { anime } from '../data/anime.js'
import { useMyList } from '../context/MyListContext.jsx'
import { brand } from '../config/brand.js'

export default function GenresPage() {
  const { genre } = useParams()
  const navigate = useNavigate()
  const { myList, setMyList } = useMyList()
  const [previewAnime, setPreviewAnime] = useState(null)

  // Handle Escape key for modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && previewAnime) {
        setPreviewAnime(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [previewAnime])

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

  const handlePlay = (animeItem) => {
    setPreviewAnime(animeItem)
  }

  // Get all unique genres and count titles per genre
  const genreData = useMemo(() => {
    const genreMap = new Map()
    
    anime.forEach(item => {
      item.genres.forEach(genre => {
        const count = genreMap.get(genre) || 0
        genreMap.set(genre, count + 1)
      })
    })
    
    return Array.from(genreMap.entries())
      .map(([genre, count]) => ({ genre, count }))
      .sort((a, b) => a.genre.localeCompare(b.genre))
  }, [])

  // Filter anime by selected genre
  const filteredAnime = useMemo(() => {
    if (!genre) return []
    return anime.filter(item => item.genres.includes(genre))
  }, [genre])

  // If a specific genre is selected, show filtered content
  if (genre) {
    return (
      <div className="kairo-page">
        <Navbar />
        <main className="kairo-page-without-hero">
          <div className="kairo-shell">
            <div className="kairo-page-header">
              <Link to="/genres" className="kairo-back-link">← Back to Genres</Link>
              <h1 className="kairo-page-title">{genre}</h1>
              <p className="kairo-page-subtitle">{filteredAnime.length} titles</p>
            </div>

            {filteredAnime.length > 0 ? (
              <ContentRow
                title={`${genre} Anime`}
                animeList={filteredAnime}
                showProgress={false}
                showPlay={true}
                showMyList={true}
                myList={myList}
                onPlay={handlePlay}
                onMyListToggle={handleMyListToggle}
              />
            ) : (
              <div className="kairo-empty-state kairo-empty-state-with-icon">
                <svg className="kairo-empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                <p className="kairo-empty-state-title">No titles found</p>
                <p className="kairo-empty-state-text">There are no anime in this genre yet. Try exploring other genres or browse our full collection.</p>
                <Link to="/browse" className="kairo-btn kairo-btn-primary">
                  Browse All Anime
                </Link>
              </div>
            )}
          </div>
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

  // Show all genres
  return (
    <div className="kairo-page">
      <Navbar />
      <main className="kairo-page-without-hero">
        <div className="kairo-shell">
          <div className="kairo-page-header">
            <h1 className="kairo-page-title">Genres</h1>
            <p className="kairo-page-subtitle">Browse by category</p>
          </div>

          <div className="kairo-genres-grid">
            {genreData.map(({ genre, count }) => (
              <Link 
                key={genre}
                to={`/genres/${encodeURIComponent(genre)}`}
                className="kairo-genre-card"
              >
                <div className="kairo-genre-card-content">
                  <h2 className="kairo-genre-card-title">{genre}</h2>
                  <p className="kairo-genre-card-count">{count} titles</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
