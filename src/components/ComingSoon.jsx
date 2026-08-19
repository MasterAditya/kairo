import { Link } from 'react-router-dom'

export default function ComingSoon() {
  return (
    <section className="kairo-section">
      <div className="kairo-shell">
        <div className="kairo-coming-soon">
          <h2 className="kairo-section-title">More Stories Arriving</h2>
          <p className="kairo-coming-soon-text">
            The KAIRO library is expanding. Additional genres, titles, and features are in development.
          </p>
          <div className="kairo-coming-soon-actions">
            <Link to="/discover" className="kairo-btn kairo-btn-secondary">
              Discover More
            </Link>
            <Link to="/genres" className="kairo-btn kairo-btn-secondary">
              Browse Genres
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
