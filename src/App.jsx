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
import BrowsePage from './pages/BrowsePage.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import GenresPage from './pages/GenresPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import MyListPage from './pages/MyListPage.jsx'
import { anime } from './data/anime.js'
import { useMyList } from './context/MyListContext.jsx'

function HomePage() {
  const { myList, setMyList } = useMyList()
  const [activeGenre, setActiveGenre] = useState('All')
  const [previewAnime, setPreviewAnime] = useState(null)

  // Filter anime based on genre
  const filteredAnime = useMemo(() => {
    return anime.filter((item) => {
      const matchesGenre = activeGenre === 'All' || item.genres.includes(activeGenre)
      return matchesGenre
    })
  }, [activeGenre])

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

  // Get all unique genres
  const allGenres = useMemo(() => {
    const genres = new Set()
    anime.forEach(item => {
      item.genres.forEach(genre => genres.add(genre))
    })
    return Array.from(genres).sort()
  }, [])

  // Get genre-specific collections
  const fantasyAnime = useMemo(() => {
    return anime.filter(item => item.genres.includes('Fantasy')).slice(0, 8)
  }, [])

  const actionAnime = useMemo(() => {
    return anime.filter(item => item.genres.includes('Action')).slice(0, 8)
  }, [])

  const romanceAnime = useMemo(() => {
    return anime.filter(item => item.genres.includes('Romance')).slice(0, 8)
  }, [])

  const scifiFantasyAnime = useMemo(() => {
    return anime.filter(item => item.genres.includes('Science-Fantasy') || item.genres.includes('Science-Fiction')).slice(0, 8)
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

  return (
    <div className="kairo-page">
      <Navbar />
      <main>
        <Hero onPlay={handlePlay} />
        
        <ContentRow
          title="Continue Watching"
          animeList={continueWatching}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
          useContinueWatchingCards={true}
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
              <Link to="/genres" className="kairo-section-link">View all genres →</Link>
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
          title="Featured Picks"
          animeList={kairoSelects}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

        <ContentRow
          title="Popular This Week"
          animeList={anime.slice(0, 6)}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

        <ContentRow
          title="Staff Picks"
          animeList={anime.slice(6, 12)}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

        <ContentRow
          title="Fantasy Worlds"
          animeList={fantasyAnime}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

        <ContentRow
          title="Action & Adventure"
          animeList={actionAnime}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

        <ContentRow
          title="Romance Stories"
          animeList={romanceAnime}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

        <ContentRow
          title="Science-Fantasy"
          animeList={scifiFantasyAnime}
          showProgress={false}
          showPlay={true}
          showMyList={true}
          myList={myList}
          onPlay={handlePlay}
          onMyListToggle={handleMyListToggle}
        />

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

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/genres" element={<GenresPage />} />
        <Route path="/genres/:genre" element={<GenresPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/my-list" element={<MyListPage />} />
        <Route 
          path="/anime/:slug" 
          element={
            <AnimeDetailPage 
              myList={myList}
              setMyList={setMyList}
            />
          } 
        />
      </Routes>
    </>
  )
}
