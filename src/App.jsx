import { useState, useMemo, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ContentRow from './components/ContentRow.jsx'
import GenreFilter from './components/GenreFilter.jsx'
import PreviewModal from './components/PreviewModal.jsx'
import ComingSoon from './components/ComingSoon.jsx'
import AnimeDetailPage from './components/AnimeDetailPage.jsx'
import Footer from './components/Footer.jsx'
import { anime } from './data/anime.js'
import { useMyList } from './context/MyListContext.jsx'

function HomePage() {
  const { myList, setMyList } = useMyList()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeGenre, setActiveGenre] = useState('All')
  const [previewAnime, setPreviewAnime] = useState(null)
  const [showMyListSection, setShowMyListSection] = useState(false)

  // Filter anime based on search and genre
  const filteredAnime = useMemo(() => {
    return anime.filter((item) => {
      const matchesSearch = searchQuery === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesGenre = activeGenre === 'All' || item.genres.includes(activeGenre)
      return matchesSearch && matchesGenre
    })
  }, [searchQuery, activeGenre])

  // Get continue watching items
  const continueWatching = useMemo(() => {
    return anime
      .filter((item) => item.progress > 0 && item.progress < 100)
      .slice(0, 4)
  }, [])

  // Get trending items
  const trending = useMemo(() => {
    return anime.filter((item) => item.trending).slice(0, 8)
  }, [])

  // Get new items
  const newReleases = useMemo(() => {
    return anime.filter((item) => item.isNew).slice(0, 8)
  }, [])

  // Get kairo selects (featured and high rated)
  const kairoSelects = useMemo(() => {
    return anime.filter((item) => item.featured || item.trending).slice(0, 6)
  }, [])

  // Get My List items
  const myListItems = useMemo(() => {
    return anime.filter((item) => myList.has(item.id))
  }, [myList])

  // Get all unique genres
  const allGenres = useMemo(() => {
    const genres = new Set()
    anime.forEach(item => {
      item.genres.forEach(genre => genres.add(genre))
    })
    return Array.from(genres).sort()
  }, [])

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

  const handleMyListClick = () => {
    setShowMyListSection(!showMyListSection)
  }

  return (
    <div className="kairo-page">
      <Navbar 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMyListClick={handleMyListClick}
      />
      <main>
        <Hero onPlay={handlePlay} />
        
        {!searchQuery && activeGenre === 'All' && !showMyListSection && (
          <>
            <ContentRow
              title="Continue Watching"
              animeList={continueWatching}
              showProgress={true}
              showPlay={true}
              showMyList={true}
              myList={myList}
              onPlay={handlePlay}
              onMyListToggle={handleMyListToggle}
            />
            <ContentRow
              title="Trending Now"
              animeList={trending}
              showProgress={false}
              showPlay={true}
              showMyList={true}
              myList={myList}
              onPlay={handlePlay}
              onMyListToggle={handleMyListToggle}
            />
            <ContentRow
              title="New & Noteworthy"
              animeList={newReleases}
              showProgress={false}
              showPlay={true}
              showMyList={true}
              myList={myList}
              onPlay={handlePlay}
              onMyListToggle={handleMyListToggle}
            />
            <section className="kairo-section">
              <div className="kairo-shell">
                <div className="kairo-section-header">
                  <h2 className="kairo-section-title">Explore by Genre</h2>
                </div>
                <GenreFilter 
                  activeGenre={activeGenre} 
                  onGenreChange={setActiveGenre}
                  genres={allGenres}
                />
                <ContentRow
                  title={activeGenre === 'All' ? 'All Stories' : `${activeGenre}`}
                  animeList={filteredAnime}
                  showProgress={false}
                  showPlay={true}
                  showMyList={true}
                  myList={myList}
                  onPlay={handlePlay}
                  onMyListToggle={handleMyListToggle}
                />
              </div>
            </section>
            <ContentRow
              title="KAIRO Selects"
              animeList={kairoSelects}
              showProgress={false}
              showPlay={true}
              showMyList={true}
              myList={myList}
              onPlay={handlePlay}
              onMyListToggle={handleMyListToggle}
            />
          </>
        )}

        {showMyListSection && (
          <>
            {myListItems.length > 0 ? (
              <ContentRow
                title="My List"
                animeList={myListItems}
                showProgress={false}
                showPlay={true}
                showMyList={true}
                myList={myList}
                onPlay={handlePlay}
                onMyListToggle={handleMyListToggle}
              />
            ) : (
              <section className="kairo-section">
                <div className="kairo-shell">
                  <div className="kairo-empty-state">
                    <p className="kairo-empty-state-title">Your List is Empty</p>
                    <p className="kairo-empty-state-text">Save titles here to keep them close.</p>
                    <button 
                      className="kairo-btn kairo-btn-primary" 
                      style={{ marginTop: '1.5rem' }}
                      onClick={() => setShowMyListSection(false)}
                      type="button"
                    >
                      Browse Anime
                    </button>
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        {searchQuery && (
          <ContentRow
            title={`Search: "${searchQuery}"`}
            animeList={filteredAnime}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />
        )}

        <ComingSoon />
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

export default function App() {
  const location = useLocation()
  const { myList, setMyList } = useMyList()
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/anime/:slug" 
          element={
            <AnimeDetailPage 
              myList={myList}
              setMyList={setMyList}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          } 
        />
      </Routes>
    </>
  )
}
