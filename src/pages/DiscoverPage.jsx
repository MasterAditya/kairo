import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import ContentRow from '../components/ContentRow.jsx'
import PreviewModal from '../components/PreviewModal.jsx'
import Footer from '../components/Footer.jsx'
import { anime } from '../data/anime.js'
import { useMyList } from '../context/MyListContext.jsx'
import { brand } from '../config/brand.js'

export default function DiscoverPage() {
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

  // Curated sections with different ordering
  const trendingNow = useMemo(() => {
    return [...anime].filter(item => item.trending).slice(0, 8)
  }, [])

  const newReleases = useMemo(() => {
    return [...anime].filter(item => item.isNew).reverse().slice(0, 8)
  }, [])

  const featuredPicks = useMemo(() => {
    return [...anime].filter(item => item.featured).slice(0, 6)
  }, [])

  const hiddenGems = useMemo(() => {
    return [...anime].filter(item => !item.trending && !item.featured).slice(0, 6)
  }, [])

  const romancePicks = useMemo(() => {
    return [...anime].filter(item => item.genres.includes('Romance')).slice(0, 6)
  }, [])

  const darkFantasyPicks = useMemo(() => {
    return [...anime].filter(item => 
      item.genres.includes('Dark Fantasy') || 
      (item.genres.includes('Fantasy') && item.genres.includes('Drama'))
    ).slice(0, 6)
  }, [])

  const sciFiPicks = useMemo(() => {
    return [...anime].filter(item => 
      item.genres.includes('Science-Fiction') || 
      item.genres.includes('Science-Fantasy')
    ).slice(0, 6)
  }, [])

  const recentlyAdded = useMemo(() => {
    return [...anime].reverse().slice(0, 6)
  }, [])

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
      <main className="kairo-page-without-hero">
        <div className="kairo-shell">
          <div className="kairo-page-header">
            <h1 className="kairo-page-title">Discover</h1>
            <p className="kairo-page-subtitle">Find your next favorite story</p>
          </div>

          <ContentRow
            title="Trending Now"
            animeList={trendingNow}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title="New Releases"
            animeList={newReleases}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title={`${brand.name} Picks`}
            animeList={featuredPicks}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title="Hidden Gems"
            animeList={hiddenGems}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title="Romance Picks"
            animeList={romancePicks}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title="Dark Fantasy Picks"
            animeList={darkFantasyPicks}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title="Sci-Fi Picks"
            animeList={sciFiPicks}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />

          <ContentRow
            title="Recently Added"
            animeList={recentlyAdded}
            showProgress={false}
            showPlay={true}
            showMyList={true}
            myList={myList}
            onPlay={handlePlay}
            onMyListToggle={handleMyListToggle}
          />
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
