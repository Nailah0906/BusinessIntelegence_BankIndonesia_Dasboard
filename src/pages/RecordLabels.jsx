import {
  Card,
  Bars,
  LineChart,
  Icon,
} from '../components/DashboardPrimitives'

export default function RecordLabels({
  data,
  meta,
  labels,
  rising,
  year,
  setSearch,
}) {
  return (
    <>
      {/* Statistics */}
        <div className="metrics">
        {[
            [
            'Active labels',
            data.record_labels.total_active_labels.toLocaleString(),
            'Record labels in graph',
            6,
            ],
            [
            'Top label',
            String(labels[0]?.name || '—'),
            'Highest total works',
            1,
            ],
            [
            'Top label works',
            Number(labels[0]?.total_works || 0).toLocaleString(),
            'Works connected',
            5,
            ],
            [
            'Oceanus Folk works',
            data.q2_oceanus_folk.total_works,
            'Genre-specific analysis',
            7,
            ],
        ].map(([name, value, caption, icon], i) => (
            <div className="panel metric" key={String(name)}>
            <div className="metric-top">
                <span>{name}</span>

                <span className={`metric-icon tone-${i}`}>
                <Icon i={Number(icon)} />
                </span>
            </div>

            <strong
                style={{
                fontSize: String(value).length > 16 ? 17 : 27,
                }}
            >
                {value}
            </strong>

            <p>{caption}</p>
            </div>
        ))}
        </div>

      {/* Charts */}
      <div className="grid-cards">
        <Card
          title="Top Record Labels"
          sub="Ranked by total connected works"
        >
          <Bars
            items={labels.slice(0, 10).map((label) => [
              String(label.name),
              Number(label.total_works),
            ])}
            onPick={(name) => setSearch(name)}
          />
        </Card>

        <Card
          title="Record Label Activity"
          sub="Recorded and distributed relationships"
        >
          <Bars
            items={labels.slice(0, 10).map((label) => [
              String(label.name),
              Number(label.recorded_count) +
                Number(label.distributed_count),
            ])}
          />
        </Card>

        <Card
          title="Record Label Yearly Trend"
          sub={
            data.record_labels.top_overall_yearly_trend[0]?.name ||
            'Top label'
          }
        >
          <LineChart
            items={(
              data.record_labels.top_overall_yearly_trend[0]
                ?.yearly || []
            ).filter(
              (item) =>
                year === 'All years' ||
                Math.floor(Number(item.year) / 10) * 10 ===
                  Number(year.slice(0, 4))
            )}
            valueKey="works"
            labelKey="year"
          />
        </Card>

        <Card
          title="Rising Artist Candidates"
          sub="Ranked by prepared rising score"
        >
          <Bars
            items={rising.slice(0, 10).map((artist) => [
              String(artist.name),
              Number(artist.rising_score),
            ])}
            onPick={(name) => setSearch(name)}
          />
        </Card>
      </div>

      {/* Record Label Explorer */}
      <div className="mt-4">
        <Card
          title="Record label explorer"
          sub={`${labels.length} labels in the current search`}
        >
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Label</th>
                  <th>Total works</th>
                  <th>Notable works</th>
                  <th>Notable rate</th>
                  <th>Recorded</th>
                  <th>Distributed</th>
                  <th>Period</th>
                  <th>Top genre</th>
                </tr>
              </thead>

              <tbody>
                {labels.map((label) => (
                  <tr key={label.id}>
                    <td>{label.name}</td>
                    <td>
                      {Number(label.total_works).toLocaleString()}
                    </td>
                    <td>
                      {Number(label.notable_works).toLocaleString()}
                    </td>
                    <td>{label.notable_rate}%</td>
                    <td>
                      {Number(label.recorded_count).toLocaleString()}
                    </td>
                    <td>
                      {Number(label.distributed_count).toLocaleString()}
                    </td>
                    <td>
                      {label.first_year}–{label.latest_year}
                    </td>
                    <td>{label.top_genre}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  )
}