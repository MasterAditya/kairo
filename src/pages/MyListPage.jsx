import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AnimeCard from '../components/AnimeCard.jsx'
import Footer from '../components/Footer.jsx'
import { anime } from '../data/anime.js'
import { useMyList } from '../context/MyListContext.jsx'
import { brand } from '../config/brand.js'

export default function MyListPage() {
  const { myList, setMyList } = useMyList()

  const myListItems = useMemo(() => {
    return anime.filter((item) => myList.has(item.id))
  }, [myList])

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
            <h1 className="kairo-page-title">My List</h1>
            <p className="kairo-page-subtitle">Your saved anime</p>
          </div>

          {myListItems.length === 0 ? (
            <div className="kairo-empty-state kairo-empty-state-with-icon">
              <svg className="kairo-empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              <p className="kairo-empty-state-title">Your List is Empty</p>
              <p className="kairo-empty-state-text">Save titles here to keep them close. Start exploring our collection to build your personal library.</p>
              <Link to="/browse" className="kairo-btn kairo-btn-primary">
                Browse Anime
              </Link>
            </div>
          ) : (
            <div className="kairo-browse-grid">
              {myListItems.map((animeItem) => (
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
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
