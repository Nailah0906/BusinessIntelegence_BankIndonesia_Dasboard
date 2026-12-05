import {
  Card,
  Bars,
  Graph,
  Icon,
} from '../components/DashboardPrimitives'

export default function ArtistRelationships({
  data,
  meta,
  artistList,
  collaborators,
}) {
  const safeMeta = meta ?? data?.meta ?? {}
  const safeArtists = Array.isArray(artistList)
    ? artistList
    : data?.industry_artists?.top_influential ?? []
  const safeCollaborators = Array.isArray(collaborators)
    ? collaborators
    : data?.industry_artists?.top_collaborative ?? []

  const sailorProfile = data?.q1_sailor?.profile ?? {}
  const sailorCollaborators = Array.isArray(data?.q1_sailor?.collaborators)
    ? data.q1_sailor.collaborators
    : []
  const egoNodes = Array.isArray(data?.q1_sailor?.ego_graph?.nodes)
    ? data.q1_sailor.ego_graph.nodes
    : []
  const egoLinks = Array.isArray(data?.q1_sailor?.ego_graph?.links)
    ? data.q1_sailor.ego_graph.links
    : []

  const activeArtistsCount = Number(
    data?.industry_artists?.total_active_artists ?? 0
  )
  const notableWorksCount = Number(
    safeMeta?.notable_with_notoriety_date ?? 0
  )

  return (
    <>
      {/* 1. Ringkasan Statistik Artis */}
      <div className="metrics">
        {[
          [
            'Active artists',
            activeArtistsCount.toLocaleString(),
            'Artists in analysis',
            6,
          ],
          [
            'Top influence',
            String(safeArtists[0]?.name || '—'),
            'Highest ranked artist',
            1,
          ],
          [
            'Top collaborators',
            String(safeCollaborators[0]?.name || '—'),
            'Most collaboration links',
            5,
          ],
          [
            'Notable works',
            notableWorksCount.toLocaleString(),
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
      {egoNodes.length > 0 ? (
        <Graph nodes={egoNodes} links={egoLinks} />
      ) : (
        <Card
          title="Knowledge graph · Sailor Shift"
          sub="Ego-network extracted from the MC1 graph summary."
        >
          <p className="empty">No graph data available.</p>
        </Card>
      )}

      {/* 3. Analisis Pengaruh & Kolaborasi Artis */}
      <div className="grid-cards mt-4">
        <Card
          title="Top Influential Artists"
          sub="Influenced others · top 10"
        >
          {safeArtists.length > 0 ? (
            <Bars
              items={safeArtists.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.influenced_others || 0),
              ])}
            />
          ) : (
            <p className="empty">No matching artists found.</p>
          )}
        </Card>

        <Card
          title="Top Collaborative Artists"
          sub="Number of collaborators · top 10"
        >
          {safeCollaborators.length > 0 ? (
            <Bars
              items={safeCollaborators.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.collaborator_count || 0),
              ])}
            />
          ) : (
            <p className="empty">No collaborator data available.</p>
          )}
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
              <strong>{sailorProfile.total_works ?? '—'}</strong>
            </div>

            <div>
              <p className="sub">Notable works</p>
              <strong>{sailorProfile.notable_works ?? '—'}</strong>
            </div>

            <div>
              <p className="sub">Debut</p>
              <strong>{sailorProfile.debut_year ?? '—'}</strong>
            </div>

            <div>
              <p className="sub">Latest</p>
              <strong>{sailorProfile.latest_year ?? '—'}</strong>
            </div>
          </div>
        </Card>

        <Card
          title="Sailor Shift Collaborators"
          sub="Collaboration count"
        >
          {sailorCollaborators.length > 0 ? (
            <Bars
              items={sailorCollaborators.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.count || 0),
              ])}
            />
          ) : (
            <p className="empty">No Sailor Shift collaborators found.</p>
          )}
        </Card>
      </div>
    </>
  )
}