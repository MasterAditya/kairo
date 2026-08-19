export default function GenreFilter({ activeGenre, onGenreChange, genres }) {
  const genreList = genres || ['All', 'Action', 'Fantasy', 'Romance', 'Drama', 'Sci-Fi']

  return (
    <div className="kairo-genre-filter">
      {genreList.map((genre) => (
        <button
          key={genre}
          className={`kairo-genre-btn ${activeGenre === genre ? 'kairo-genre-btn-active' : ''}`}
          onClick={() => onGenreChange(genre)}
          type="button"
        >
          {genre}
        </button>
      ))}
    </div>
  )
}
