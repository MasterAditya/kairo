import AnimeCard from './AnimeCard'

export default function ContentRow({ 
  title, 
  animeList, 
  showProgress = false, 
  showPlay = false,
  showMyList = false,
  myList = new Set(),
  onPlay,
  onMyListToggle 
}) {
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

  return (
    <section className="kairo-section">
      <div className="kairo-shell">
        <div className="kairo-section-header">
          <h2 className="kairo-section-title">{title}</h2>
        </div>
        <div className="kairo-content-rail">
          {animeList.map((anime) => (
            <AnimeCard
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
      </div>
    </section>
  )
}
