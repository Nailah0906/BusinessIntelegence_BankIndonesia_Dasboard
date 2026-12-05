import {
  Card,
  Bars,
  Graph,
  Icon,
} from '../components/DashboardPrimitives'

export default function ArtistRelationships({
  data,
  meta,
  artistList = [],
  collaborators = [],
}) {
  return (
    <>
      {/* 1. Ringkasan Statistik Artis */}
      <div className="metrics">
        {[
          [
            'Active artists',
            data.industry_artists.total_active_artists.toLocaleString(),
            'Artists in analysis',
            6,
          ],
          [
            'Top influence',
            String(artistList[0]?.name || '—'),
            'Highest ranked artist',
            1,
          ],
          [
            'Top collaborators',
            String(collaborators[0]?.name || '—'),
            'Most collaboration links',
            5,
          ],
          [
            'Notable works',
            meta.notable_with_notoriety_date.toLocaleString(),
            'With notoriety date',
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

            <strong
              style={{
                fontSize: String(value).length > 14 ? 18 : 26,
              }}
            >
              {value}
            </strong>

            <p>{caption}</p>
          </div>
        ))}
      </div>

      {/* 2. Knowledge Graph Sailor Shift */}
      <Graph
        nodes={data.q1_sailor.ego_graph.nodes}
        links={data.q1_sailor.ego_graph.links}
      />

      {/* 3. Analisis Pengaruh & Kolaborasi Artis */}
      <div className="grid-cards mt-4">
        <Card
          title="Top Influential Artists"
          sub="Influenced others · top 10"
        >
          <Bars
            items={artistList.slice(0, 10).map((artist) => [
              String(artist.name),
              Number(artist.influenced_others),
            ])}
          />
        </Card>

        <Card
          title="Top Collaborative Artists"
          sub="Number of collaborators · top 10"
        >
          <Bars
            items={collaborators.slice(0, 10).map((artist) => [
              String(artist.name),
              Number(artist.collaborator_count),
            ])}
          />
        </Card>

        <Card
          title="Sailor Shift Profile"
          sub="Artist selected for MC1 analysis"
        >
          <div
            className="metrics mt-4"
            style={{
              gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
            }}
          >
            <div>
              <p className="sub">Total works</p>
              <strong>{data.q1_sailor.profile.total_works}</strong>
            </div>

            <div>
              <p className="sub">Notable works</p>
              <strong>{data.q1_sailor.profile.notable_works}</strong>
            </div>

            <div>
              <p className="sub">Debut</p>
              <strong>{data.q1_sailor.profile.debut_year}</strong>
            </div>

            <div>
              <p className="sub">Latest</p>
              <strong>{data.q1_sailor.profile.latest_year}</strong>
            </div>
          </div>
        </Card>

        <Card
          title="Sailor Shift Collaborators"
          sub="Collaboration count"
        >
          <Bars
            items={data.q1_sailor.collaborators
              .slice(0, 10)
              .map((artist) => [
                String(artist.name),
                Number(artist.count),
              ])}
          />
        </Card>
      </div>
    </>
  )
}