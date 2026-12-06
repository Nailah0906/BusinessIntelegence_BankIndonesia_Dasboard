
import './HomePage.css'

const artists = [
  {
    name: 'The Weeknd',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/The_Weeknd_Portrait_by_Brian_Ziff.jpg/500px-The_Weeknd_Portrait_by_Brian_Ziff.jpg',
    className: 'artist-weeknd',
  },
  {
    name: 'Beyoncé',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Beyonce.jpg/500px-Beyonce.jpg',
    className: 'artist-beyonce',
  },
  {
    name: 'Drake',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/2/21/Drake_in_2011.jpg',
    className: 'artist-drake',
  },
]

export default function HomePage({ onExplore }) {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-content">
          <div className="home-label">
            <span className="home-label-dot" />
            VAST CHALLENGE 2025 · MINI-CHALLENGE 1
          </div>

          <h1>
            Explore the
            <br />
            <span>Music Industry.</span>
          </h1>

          <p className="home-description">
            Discover the connections between artists, songs, genres, and
            record labels through music industry knowledge graph analytics.
          </p>

          <button className="home-explore-button" onClick={onExplore}>
            <span>Explore Dashboard</span>
            <span className="home-button-arrow">→</span>
          </button>

          <div className="home-bottom-note">
            <span className="home-note-line" />
            MUSIC INDUSTRY KNOWLEDGE GRAPH ANALYTICS
          </div>
        </div>

        <div className="home-artist-visual">
          <div className="home-glow" />

          <div className="home-artist-card home-card-back">
            <img
              src={artists[1].image}
              alt={artists[1].name}
              loading="lazy"
            />
            <span>{artists[1].name}</span>
          </div>

          <div className="home-artist-card home-card-side">
            <img
              src={artists[2].image}
              alt={artists[2].name}
              loading="lazy"
            />
            <span>{artists[2].name}</span>
          </div>

          <div className="home-artist-card home-card-main">
            <img
              src={artists[0].image}
              alt={artists[0].name}
            />
            <div className="home-artist-caption">
              <span>FEATURED ARTIST</span>
              <strong>{artists[0].name}</strong>
            </div>
          </div>

          <div className="home-floating-tag">
            <span className="home-tag-icon">♫</span>
            <div>
              <strong>Music Connections</strong>
              <span>Discover the network</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-visualizer-section">
        <div className="home-visualizer-heading">
          <span>LISTEN · EXPLORE · DISCOVER</span>
          <span className="home-visualizer-status">
            <span />
            KNOWLEDGE GRAPH
          </span>
        </div>

        <div className="home-visualizer">
          {Array.from({ length: 64 }, (_, index) => (
            <span
              key={index}
              style={{
                height: `${12 + Math.abs(Math.sin(index * 0.65)) * 48}px`,
                opacity: 0.35 + Math.abs(Math.sin(index * 0.4)) * 0.65,
              }}
            />
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <span>Music Insight</span>
        <span>Music Industry Knowledge Graph Analytics</span>
      </footer>
    </div>
  )
}
