import { useState, useMemo, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AnimeCard from '../components/AnimeCard.jsx'
import Footer from '../components/Footer.jsx'
import { anime } from '../data/anime.js'
import { useMyList } from '../context/MyListContext.jsx'
import { brand } from '../config/brand.js'

export default function SearchPage() {
  const { myList, setMyList } = useMyList()
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const inputRef = useRef(null)

  // Auto-focus search input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  // Update URL when search query changes
  useEffect(() => {
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() })
    } else {
      setSearchParams({})
    }
  }, [searchQuery, setSearchParams])

  // Filter anime based on search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    
    const query = searchQuery.toLowerCase()
    return anime.filter(item => {
      const matchesTitle = item.title.toLowerCase().includes(query)
      const matchesGenre = item.genres.some(genre => 
        genre.toLowerCase().includes(query)
      )
      const matchesSynopsis = item.synopsis?.toLowerCase().includes(query)
      return matchesTitle || matchesGenre || matchesSynopsis
    })
  }, [searchQuery])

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

  const handleClearSearch = () => {
    setSearchQuery('')
  }

  return (
    <div className="kairo-page">
      <Navbar />
      <main className="kairo-page-without-hero">
        <div className="kairo-shell">
          <div className="kairo-search-page-header">
            <h1 className="kairo-page-title">Search</h1>
            <p className="kairo-page-subtitle">Find anime by title, genre, or description</p>
          </div>

          <div className="kairo-search-page-input-wrapper">
            <div className="kairo-search-page-input-container">
              <svg className="kairo-search-page-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="kairo-search-page-input"
                placeholder="Search anime..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search anime"
              />
              {searchQuery && (
                <button
                  className="kairo-search-page-clear"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  type="button"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {!searchQuery.trim() && (
            <div className="kairo-search-page-empty">
              <p className="kairo-search-page-hint">Start typing to search for anime</p>
            </div>
          )}

          {searchQuery.trim() && searchResults.length === 0 && (
            <div className="kairo-empty-state kairo-empty-state-with-icon">
              <svg className="kairo-empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <p className="kairo-empty-state-title">No results found</p>
              <p className="kairo-empty-state-text">
                No anime matches "{searchQuery}". Try a different search term or browse our full collection.
              </p>
              <Link to="/browse" className="kairo-btn kairo-btn-primary">
                Browse All Anime
              </Link>
            </div>
          )}

          {searchQuery.trim() && searchResults.length > 0 && (
            <>
              <div className="kairo-search-page-results-header">
                <p className="kairo-search-page-results-count">
                  {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
                </p>
              </div>
              <div className="kairo-browse-grid">
                {searchResults.map((animeItem) => (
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
                      onMyListToggle={handleMyListToggle}
                    />
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
