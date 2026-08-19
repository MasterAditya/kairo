import { useState, useMemo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AnimeCard from '../components/AnimeCard.jsx'
import PreviewModal from '../components/PreviewModal.jsx'
import Footer from '../components/Footer.jsx'
import { anime } from '../data/anime.js'
import { useMyList } from '../context/MyListContext.jsx'
import { brand } from '../config/brand.js'

export default function BrowsePage() {
  const { myList, setMyList } = useMyList()
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [sortBy, setSortBy] = useState('default')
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

  // Handle genre from URL params
  useEffect(() => {
    const genreParam = searchParams.get('genre')
    if (genreParam) {
      setSelectedGenre(decodeURIComponent(genreParam))
    }
  }, [searchParams])

  // Get all unique genres
  const allGenres = useMemo(() => {
    const genres = new Set()
    anime.forEach(item => {
      item.genres.forEach(genre => genres.add(genre))
    })
    return ['All', ...Array.from(genres).sort()]
  }, [])

  // Filter and sort anime
  const filteredAnime = useMemo(() => {
    let result = [...anime]
    
    // Filter by genre
    if (selectedGenre !== 'All') {
      result = result.filter(item => item.genres.includes(selectedGenre))
    }
    
    // Sort
    if (sortBy === 'year') {
      result.sort((a, b) => b.year - a.year)
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title))
    }
    
    return result
  }, [selectedGenre, sortBy])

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

  return (
    <div className="kairo-page">
      <Navbar />
      <main className="kairo-page-without-hero">
        <div className="kairo-shell">
          <div className="kairo-page-header">
            <h1 className="kairo-page-title">Browse Library</h1>
            <p className="kairo-page-subtitle">Complete anime catalog</p>
          </div>

          <div className="kairo-browse-controls">
            <div className="kairo-browse-filter">
              <label className="kairo-browse-label">Genre</label>
              <select 
                className="kairo-browse-select"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
              >
                {allGenres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            <div className="kairo-browse-sort">
              <label className="kairo-browse-label">Sort by</label>
              <select 
                className="kairo-browse-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="year">Year</option>
                <option value="title">Title</option>
              </select>
            </div>
          </div>

          {filteredAnime.length === 0 ? (
            <div className="kairo-empty-state">
              <p className="kairo-empty-state-title">No titles found</p>
              <p className="kairo-empty-state-text">Try selecting a different genre.</p>
            </div>
          ) : (
            <div className="kairo-browse-grid">
              {filteredAnime.map((animeItem) => (
                <Link 
                  key={animeItem.id} 
                  to={`/anime/${animeItem.slug}`}
                  className="kairo-browse-card-link"
                >
                  <AnimeCard
                    anime={animeItem}
                    showPlay={true}
                    showMyList={true}
                    inMyList={myList.has(animeItem.id)}
                    onPlay={handlePlay}
                    onMyListToggle={handleMyListToggle}
                  />
                </Link>
              ))}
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
