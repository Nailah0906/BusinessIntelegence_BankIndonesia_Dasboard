
import {
  Card,
  LineChart,
  LollipopChart,
  DotPlot,
  Treemap,
} from '../components/DashboardPrimitives'

export default function MusicPopularity({
  data,
  genre,
  search,
  year,
}) {
  const popularData = data.industry_artists.top_popular || []
  const oceanus = data.q2_oceanus_folk || {}

  const searchText = (search || '').trim().toLowerCase()

  // Filter popular artists
  const popularArtists = popularData.filter(artist => {
    const matchesGenre =
      genre === 'All genres' ||
      artist.primary_genre === genre

    const matchesSearch =
      !searchText ||
      artist.name.toLowerCase().includes(searchText) ||
      artist.primary_genre.toLowerCase().includes(searchText)

    return matchesGenre && matchesSearch
  })

  // Filter and rank popular genres
  const popularGenres = (data.overview.genres || [])
    .filter(item => {
      const matchesGenre =
        genre === 'All genres' ||
        item.genre === genre

      const matchesSearch =
        !searchText ||
        item.genre.toLowerCase().includes(searchText)

      return matchesGenre && matchesSearch
    })
    .slice()
    .sort(
      (a, b) =>
        Number(b.total_works) - Number(a.total_works)
    )
    .slice(0, 10)

  // Filter yearly trend
  const yearlyTrend = (oceanus.yearly_trend || []).filter(item => {
    if (year === 'All years') return true

    const decade = Number(year.slice(0, 4))

    return Math.floor(Number(item.year) / 10) * 10 === decade
  })

  // Filter influenced genres
  const influencedGenres = (oceanus.influenced_genres || [])
    .filter(item => {
      return (
        !searchText ||
        item.genre.toLowerCase().includes(searchText)
      )
    })
    .slice(0, 10)

  // Genre details table
  const genreDetails = (data.overview.genres || []).filter(item => {
    const matchesGenre =
      genre === 'All genres' ||
      item.genre === genre

    const matchesSearch =
      !searchText ||
      item.genre.toLowerCase().includes(searchText)

    return matchesGenre && matchesSearch
  })

  return (
    <>
      {/* 1. Music Popularity Statistics */}
      <div className="metrics">
        {[
          [
            'Oceanus Folk works',
            Number(oceanus.total_works || 0).toLocaleString(),
            'Total works in analysis',
          ],
          [
            'Artists',
            Number(oceanus.total_artists || 0).toLocaleString(),
            'Artists associated with genre',
          ],
          [
            'Popular artists',
            popularArtists.length.toLocaleString(),
            'Artists matching current filters',
          ],
          [
            'Genres influenced',
            (oceanus.influenced_genres || []).length.toLocaleString(),
            'Genres in influence summary',
          ],
        ].map(([name, value, caption]) => (
          <div className="panel metric" key={name}>
            <div className="metric-top">
              <span>{name}</span>
            </div>

            <strong>{value}</strong>
            <p>{caption}</p>
          </div>
        ))}
      </div>

      {/* 2. Section Heading */}
      <div className="section-label">
        <h2>Music Popularity Analysis</h2>
        <span>
          Popularity and influence from the processed dataset
        </span>
      </div>

      {/* 3. Music Popularity Visualizations */}
      <div className="grid-cards">

        {/* Lollipop Chart */}
        <Card
          title="Popular Genres"
          sub="Top genres by total songs and albums"
        >
          {popularGenres.length > 0 ? (
            <LollipopChart
              items={popularGenres.map(item => [
                String(item.genre),
                Number(item.total_works || 0),
              ])}
            />
          ) : (
            <p className="empty">
              No genre data available for this filter.
            </p>
          )}
        </Card>

        {/* Line Chart */}
        <Card
          title="Popularity Trends · Oceanus Folk"
          sub="Yearly releases in the Oceanus Folk analysis"
        >
          <LineChart
            items={yearlyTrend}
            valueKey="of_releases"
            labelKey="year"
          />
        </Card>

        {/* Dot Plot */}
        <Card
          title="Top Popular Artists"
          sub="Artists ranked in the prepared popularity list"
        >
          {popularArtists.length > 0 ? (
            <DotPlot
              items={popularArtists.slice(0, 10).map(artist => [
                String(artist.name),
                Number(artist.total_works || 0),
              ])}
            />
          ) : (
            <p className="empty">
              No popular artists match the current filter.
            </p>
          )}
        </Card>

        {/* Treemap */}
        <Card
          title="Genre Influence"
          sub="Relative contribution of genres influenced by Oceanus Folk"
        >
          {influencedGenres.length > 0 ? (
            <Treemap
              items={influencedGenres.map(item => [
                String(item.genre),
                Number(item.count || 0),
              ])}
            />
          ) : (
            <p className="empty">
              No influenced genres available.
            </p>
          )}
        </Card>
      </div>

      {/* 4. Genre Details Table */}
      <section
        className="panel"
        style={{
          marginTop: '24px',
          padding: '24px',
          overflow: 'hidden',
        }}
      >
        <h2
          style={{
            margin: '0 0 6px',
            fontSize: '18px',
          }}
        >
          Genre details
        </h2>

        <p
          className="sub"
          style={{ marginBottom: '18px' }}
        >
          {genreDetails.length} genres in the current filter
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              minWidth: '760px',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr>
                {[
                  'Genre',
                  'Songs',
                  'Albums',
                  'Total works',
                  'Notable works',
                  'Notable rate',
                ].map((heading, index) => (
                  <th
                    key={heading}
                    style={{
                      padding: '13px 12px',
                      textAlign: index === 0 ? 'left' : 'right',
                      background: '#18243a',
                      color: '#f1f5f9',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      borderBottom: '1px solid #2b3548',
                    }}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {genreDetails.map(item => (
                <tr key={item.genre}>
                  <td
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      color: '#e2e8f0',
                      borderBottom: '1px solid #293344',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.genre}
                  </td>

                  <td style={cellStyle}>
                    {Number(item.songs || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(item.albums || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(item.total_works || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(item.notable_works || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(item.notable_rate || 0).toLocaleString(
                      undefined,
                      {
                        maximumFractionDigits: 1,
                      }
                    )}%
                  </td>
                </tr>
              ))}

              {genreDetails.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      padding: '24px',
                      textAlign: 'center',
                      color: '#94a3b8',
                    }}
                  >
                    No genres match the current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

const cellStyle = {
  padding: '12px',
  textAlign: 'right',
  color: '#e2e8f0',
  borderBottom: '1px solid #293344',
  whiteSpace: 'nowrap',
}
