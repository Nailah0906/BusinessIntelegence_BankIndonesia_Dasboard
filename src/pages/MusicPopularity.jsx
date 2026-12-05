export default function MusicPopularity() {
  return (
    <>
      <div className="section-label">
        <h2>Music Popularity Analysis</h2>
        <span>Popularity by genre and release year</span>
      </div>

      <div className="grid-cards">
        <div className="panel">
          <h3>Popular Genres</h3>
          <p>Popularity distribution by music genre</p>
        </div>

        <div className="panel">
          <h3>Popularity Trends</h3>
          <p>Music popularity over time</p>
        </div>

        <div className="panel">
          <h3>Top Popular Works</h3>
          <p>Most popular songs and albums</p>
        </div>

        <div className="panel">
          <h3>Genre Comparison</h3>
          <p>Compare popularity across genres</p>
        </div>
      </div>
    </>
  )
}