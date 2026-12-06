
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
          <div className="donut-row">
            <div
              className="donut"
              style={{
                background: `conic-gradient(
                  ${nodeCounts
                    .map((x, i) => {
                      const start =
                        (nodeCounts
                          .slice(0, i)
                          .reduce((s, a) => s + a[1], 0) /
                          meta.total_nodes) *
                        100

                      const end =
                        (nodeCounts
                          .slice(0, i + 1)
                          .reduce((s, a) => s + a[1], 0) /
                          meta.total_nodes) *
                        100

                      return `${colors[i]} ${start}% ${end}%`
                    })
                    .join(',')}
                )`,
              }}
            >
              <div className="donut-center">
                <strong>
                  {meta.total_nodes.toLocaleString()}
                </strong>
                <span>Entities</span>
              </div>
            </div>

            <div className="donut-legend">
              {nodeCounts.map(([name, value], i) => (
                <div
                  className="donut-legend-item"
                  key={name}
                >
                  <i
                    style={{
                      background: colors[i],
                    }}
                  />

                  <span className="donut-legend-name">
                    {name}
                  </span>

                  <strong>
                    {Number(value).toLocaleString()}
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
