import { useState, useRef, useEffect } from 'react'
import AnimeCard from './AnimeCard'
import ContinueWatchingCard from './ContinueWatchingCard'

export default function ContentRow({ 
  title, 
  animeList, 
  showProgress = false, 
  showPlay = false,
  showMyList = false,
  myList = new Set(),
  onPlay,
  onMyListToggle,
  useContinueWatchingCards = false
}) {
  const scrollContainerRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0)
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 1
      )
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      checkScroll()
      container.addEventListener('scroll', checkScroll)
      window.addEventListener('resize', checkScroll)
      return () => {
        container.removeEventListener('scroll', checkScroll)
        window.removeEventListener('resize', checkScroll)
      }
    }
  }, [animeList])

  const scrollLeft = () => {
    const container = scrollContainerRef.current
    if (container) {
      container.scrollBy({ left: -400, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    const container = scrollContainerRef.current
    if (container) {
      container.scrollBy({ left: 400, behavior: 'smooth' })
    }
  }

  if (animeList.length === 0) {
    return (
      <section className="kairo-section">
        <div className="kairo-shell">
          <div className="kairo-section-header">
            <h2 className="kairo-section-title">{title}</h2>
          </div>
          <div className="kairo-empty-state">
            <p className="kairo-empty-state-title">No stories found</p>
            <p className="kairo-empty-state-text">Try another title or explore a different genre.</p>
          </div>
        </div>
      </section>
    )
  }

  const CardComponent = useContinueWatchingCards ? ContinueWatchingCard : AnimeCard

  return (
    <section className="kairo-section">
      <div className="kairo-shell">
        <div className="kairo-section-header">
          <h2 className="kairo-section-title">{title}</h2>
        </div>
        <div className="kairo-content-rail-wrapper">
          <button
            className="kairo-content-rail-nav kairo-content-rail-nav-left"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            type="button"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div 
            ref={scrollContainerRef}
            className={`kairo-content-rail ${useContinueWatchingCards ? 'kairo-content-rail-continue' : ''}`}
          >
            {animeList.map((anime) => (
              <CardComponent
                key={anime.id}
                anime={anime}
                showProgress={showProgress}
                showPlay={showPlay}
                showMyList={showMyList}
                inMyList={myList.has(anime.id)}
                onPlay={onPlay}
                onMyListToggle={onMyListToggle}
              />
            ))}
          </div>
          <button
            className="kairo-content-rail-nav kairo-content-rail-nav-right"
            onClick={scrollRight}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            type="button"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
