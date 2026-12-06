
import { Card, Bars, LineChart } from '../components/DashboardPrimitives'

export default function RecordLabels({ data, search }) {
  const labels = data.record_labels || {}
  const risingData = data.q3_rising_stars?.top_of_artists || []
  const searchText = (search || '').trim().toLowerCase()

  const matchesSearch = item =>
    !searchText ||
    (item.name || '').toLowerCase().includes(searchText) ||
    (item.top_genre || '').toLowerCase().includes(searchText)

  const overall = (labels.top_overall || []).filter(matchesSearch)
  const topLabels = overall.slice(0, 10)

  const topLabel = topLabels[0]
  const totalLabels = Number(labels.total_active_labels || 0)
  const oceanusWorks = Number(
    data.overview?.genres?.find(
      item => item.genre === 'Oceanus Folk'
    )?.total_works || 0
  )

  const yearlyData =
    labels.top_overall_yearly_trend?.[0]?.yearly || []

  const risingArtists = risingData
    .filter(artist =>
      artist.connected_to_sailor &&
      (!searchText ||
        (artist.name || '').toLowerCase().includes(searchText))
    )
    .slice()
    .sort(
      (a, b) =>
        Number(b.rising_score || 0) -
        Number(a.rising_score || 0)
    )
    .slice(0, 10)

  const labelActivity = topLabels.map(label => [
    String(label.name),
    Number(label.recorded_count || 0) +
      Number(label.distributed_count || 0),
  ])

  const explorerLabels = overall

  return (
    <>
      <div className="metrics">
        {[
          [
            'Active labels',
            totalLabels.toLocaleString(),
            'Record labels in graph',
          ],
          [
            'Top label',
            topLabel?.name || 'No matching label',
            'Highest total works',
          ],
          [
            'Top label works',
            Number(topLabel?.total_works || 0).toLocaleString(),
            'Works connected',
          ],
          [
            'Oceanus Folk works',
            oceanusWorks.toLocaleString(),
            'Genre-specific analysis',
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

      <div className="section-label">
        <h2>Record Labels & Evolution</h2>
        <span>
          Label activity, notable works, and genre associations
        </span>
      </div>

      <div className="grid-cards">
        <Card
          title="Top Record Labels"
          sub="Ranked by total connected works"
        >
          <Bars
            items={topLabels.map(label => [
              String(label.name),
              Number(label.total_works || 0),
            ])}
          />
        </Card>

        <Card
          title="Record Label Activity"
          sub="Recorded and distributed relationships"
        >
          <Bars items={labelActivity} />
        </Card>

        <Card
          title="Record Label Yearly Trend"
          sub="Echo Chamber Records"
        >
          <LineChart
            items={yearlyData}
            valueKey="works"
            labelKey="year"
          />
        </Card>

        <Card
          title="Rising Artist Candidates"
          sub="Ranked by prepared rising score"
        >
          <Bars
            items={risingArtists.map(artist => [
              String(artist.name),
              Number(artist.rising_score || 0),
            ])}
          />
        </Card>
      </div>

      <section
        className="panel"
        style={{
          marginTop: '24px',
          padding: '24px',
          overflow: 'hidden',
        }}
      >
        <h2 style={{ margin: '0 0 6px', fontSize: '18px' }}>
          Record label explorer
        </h2>

        <p className="sub" style={{ marginBottom: '18px' }}>
          {explorerLabels.length} labels in the current search
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              minWidth: '900px',
              borderCollapse: 'collapse',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr>
                {[
                  'Label',
                  'Total works',
                  'Notable works',
                  'Notable rate',
                  'Recorded',
                  'Distributed',
                  'Period',
                  'Top genre',
                ].map((heading, index) => (
                  <th
                    key={heading}
                    style={{
                      padding: '13px 10px',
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
              {explorerLabels.map(label => (
                <tr key={label.id}>
                  <td style={firstCellStyle}>
                    {label.name}
                  </td>

                  <td style={cellStyle}>
                    {Number(label.total_works || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(label.notable_works || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(label.notable_rate || 0).toLocaleString(
                      undefined,
                      { maximumFractionDigits: 1 }
                    )}%
                  </td>

                  <td style={cellStyle}>
                    {Number(label.recorded_count || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {Number(label.distributed_count || 0).toLocaleString()}
                  </td>

                  <td style={cellStyle}>
                    {label.first_year}–{label.latest_year}
                  </td>

                  <td style={cellStyle}>
                    {label.top_genre || 'Unknown'}
                  </td>
                </tr>
              ))}

              {explorerLabels.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      padding: '24px',
                      textAlign: 'center',
                      color: '#94a3b8',
                    }}
                  >
                    No record labels match the current search.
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
  padding: '12px 10px',
  textAlign: 'right',
  color: '#e2e8f0',
  borderBottom: '1px solid #293344',
  whiteSpace: 'nowrap',
}

const firstCellStyle = {
  ...cellStyle,
  textAlign: 'left',
}
