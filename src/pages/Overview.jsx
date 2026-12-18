
import {
  Card,
  Bars,
  LineChart,
  Icon,
  colors,
} from '../components/DashboardPrimitives'

export default function Overview({
  meta,
  nodeCounts,
  topGenre,
  filteredProduction,
  artistList,
  setGenre,
  setSearch,
  setPage,
}) {
  // Menghitung total seluruh node
  const totalNodes = Number(meta.total_nodes) || 0

  // Menghitung posisi setiap bagian diagram
  let currentPercentage = 0

  const donutSegments = nodeCounts.map(([name, value], i) => {
    const numericValue = Number(value) || 0

    const percentage =
      totalNodes > 0
        ? (numericValue / totalNodes) * 100
        : 0

    const start = currentPercentage
    const end = start + percentage

    currentPercentage = end

    // Posisi angka di tengah setiap irisan
    const middleAngle = ((start + end) / 2) * 3.6 - 90
    const radius = 108

    const x =
      150 + radius * Math.cos((middleAngle * Math.PI) / 180)

    const y =
      150 + radius * Math.sin((middleAngle * Math.PI) / 180)

    return {
      name,
      value: numericValue,
      percentage,
      color: colors[i % colors.length],
      x,
      y,
    }
  })

  const gradient = donutSegments
    .map((segment, i) => {
      let start = 0

      for (let j = 0; j < i; j++) {
        start += donutSegments[j].percentage
      }

      const end = start + segment.percentage

      return `${segment.color} ${start}% ${end}%`
    })
    .join(', ')

  return (
    <>
      {/* 1. Main Statistics */}
      <div className="metrics">
        {[
          [
            'Total Nodes',
            meta.total_nodes.toLocaleString(),
            'Graph entities',
            6,
          ],
          [
            'Total Edges',
            meta.total_edges.toLocaleString(),
            'Entity relationships',
            1,
          ],
          [
            'Total Genres',
            meta.total_genres,
            'Distinct classifications',
            5,
          ],
          [
            'Release Period',
            `${meta.year_range[0]}–${meta.year_range[1]}`,
            'Release years covered',
            7,
          ],
        ].map(([name, value, caption, icon], i) => (
          <div className="panel metric" key={name}>
            <div className="metric-top">
              <span>{name}</span>

              <span className={`metric-icon tone-${i}`}>
                <Icon i={icon} />
              </span>
            </div>

            <strong>{value}</strong>
            <p>{caption}</p>
          </div>
        ))}
      </div>

      {/* 2. Industry Breakdown */}
      <div className="section-label">
        <h2>Industry breakdown</h2>
        <span>
          Actual processed dataset ·{' '}
          {meta.total_nodes.toLocaleString()} entities
        </span>
      </div>

      <div className="grid-cards">

        {/* Entity Distribution */}
        <Card
          title="Entity Distribution"
          sub="Node counts by type"
        >
          <div
            className="donut-row"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '36px',
              flexWrap: 'wrap',
              padding: '20px 8px',
            }}
          >
            {/* BIG DONUT CHART */}
            <div
              style={{
                position: 'relative',
                width: '300px',
                height: '300px',
                minWidth: '300px',
                flexShrink: 0,
              }}
            >
              <div
                className="donut"
                style={{
                  width: '300px',
                  height: '300px',
                  borderRadius: '50%',
                  background: `conic-gradient(${gradient})`,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 35px rgba(59, 130, 246, 0.12)',
                }}
              >
                {/* Donut Hole */}
                <div
                  className="donut-center"
                  style={{
                    position: 'absolute',
                    width: '166px',
                    height: '166px',
                    borderRadius: '50%',
                    background: '#0B1424',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                  }}
                >
                  <strong
                    style={{
                      fontSize: '32px',
                      fontWeight: 800,
                      letterSpacing: '-1px',
                    }}
                  >
                    {totalNodes.toLocaleString()}
                  </strong>

                  <span
                    style={{
                      fontSize: '13px',
                      color: '#94A3B8',
                      marginTop: '4px',
                    }}
                  >
                    Total Entities
                  </span>
                </div>
              </div>

              {/* NUMBER LABELS ON DONUT */}
              {donutSegments.map((segment) => (
                <div
                  key={segment.name}
                  title={`${segment.name}: ${segment.value.toLocaleString()}`}
                  style={{
                    position: 'absolute',
                    left: `${segment.x}px`,
                    top: `${segment.y}px`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: 3,
                    background: 'rgba(10, 20, 37, 0.85)',
                    color: '#FFFFFF',
                    border: `1px solid ${segment.color}`,
                    borderRadius: '7px',
                    padding: '4px 7px',
                    fontSize: '11px',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                    pointerEvents: 'none',
                  }}
                >
                  {segment.value.toLocaleString()}
                </div>
              ))}
            </div>

            {/* LEGEND */}
            <div
              className="donut-legend"
              style={{
                flex: '1',
                minWidth: '190px',
                maxWidth: '280px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
              }}
            >
              {donutSegments.map((segment) => (
                <div
                  className="donut-legend-item"
                  key={segment.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '12px 1fr auto',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <i
                    style={{
                      background: segment.color,
                      width: '11px',
                      height: '11px',
                      borderRadius: '3px',
                    }}
                  />

                  <span className="donut-legend-name">
                    {segment.name}
                  </span>

                  <strong>
                    {segment.value.toLocaleString()}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Dominant Music Genres */}
        <Card
          title="Dominant Music Genres"
          sub="Top genres by total songs and albums"
        >
          <Bars
            items={topGenre.map((genre) => [
              String(genre.genre),
              Number(genre.total_works),
            ])}
            onPick={setGenre}
          />
        </Card>

        {/* Music Production Trends */}
        <Card
          title="Music Production Trends"
          sub="Songs and albums by release year"
        >
          <LineChart
            items={filteredProduction}
            valueKey="total"
            labelKey="year"
          />
        </Card>

        {/* Most Influential Artists */}
        <Card
          title="Most Influential Artists"
          sub="Ranked by influence count from the prepared analysis"
        >
          <Bars
            items={artistList
              .slice(0, 10)
              .map((artist) => [
                String(artist.name),
                Number(artist.influenced_others),
              ])}
            onPick={(name) => {
              setSearch(name)
              setPage(1)
            }}
          />
        </Card>
      </div>

      {/* 3. Dataset Quality & Coverage */}
      <div className="mt-4">
        <Card
          title="Dataset quality & coverage"
          sub="Metadata from the processed MC1 graph"
        >
          <div className="quality-grid">
            <p>
              Missing release dates:{' '}
              <strong>{meta.missing_release_date}</strong>
            </p>

            <p>
              Missing genres:{' '}
              <strong>{meta.missing_genre}</strong>
            </p>

            <p>
              Works with notoriety date:{' '}
              <strong>{meta.works_with_notoriety_date}</strong>
            </p>

            <p>
              Duplicate person names:{' '}
              <strong>
                {meta.duplicate_person_names.toLocaleString()}
              </strong>
            </p>
          </div>
        </Card>
      </div>
    </>
  )
}