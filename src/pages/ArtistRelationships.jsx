
import { useState } from 'react'
import SailorImpactSection from '../components/SailorImpactSection'
import {
  Card,
  Graph,
  Icon,
  LollipopChart,
  DotPlot,
  Treemap,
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

  const safePopular = Array.isArray(data?.industry_artists?.top_popular)
    ? data.industry_artists.top_popular
    : []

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

  // Sailor Shift work composition
  const totalWorks = Number(sailorProfile.total_works || 0)
  const notableWorks = Number(sailorProfile.notable_works || 0)
  const otherWorks = Math.max(0, totalWorks - notableWorks)

  const notablePercentage =
    totalWorks > 0 ? (notableWorks / totalWorks) * 100 : 0

  const otherPercentage =
    totalWorks > 0 ? (otherWorks / totalWorks) * 100 : 0

  // Unique artist directory
  const artistDirectory = Array.from(
    new Map(
      [...safeArtists, ...safeCollaborators, ...safePopular]
        .filter((item) => item && item.id !== undefined)
        .map((item) => [item.id, item])
    ).values()
  )

  const [artistQuery, setArtistQuery] = useState('')
  const [selectedArtistId, setSelectedArtistId] = useState(null)

  const normalizedQuery = artistQuery.trim().toLowerCase()

  const filteredDirectory = artistDirectory.filter((artist) => {
    if (!normalizedQuery) return true

    return (
      String(artist.name || '').toLowerCase().includes(normalizedQuery) ||
      String(artist.primary_genre || '').toLowerCase().includes(normalizedQuery)
    )
  })

  const selectedArtist =
    artistDirectory.find((artist) => artist.id === selectedArtistId) ??
    filteredDirectory[0] ??
    artistDirectory[0] ??
    null

  const handlePickArtistByName = (name) => {
    const match = artistDirectory.find((artist) => artist.name === name)

    if (match) {
      setSelectedArtistId(match.id)
    }
  }

  return (
    <>
      {/* 1. Artist Statistics */}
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

      {/* 2. Sailor Shift Knowledge Graph */}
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

      {/* 3. Artist Search & Detail */}
      <div className="mt-4">
        <Card
          title="Artist Search & Detail"
          sub="Search by artist name or genre, or select an artist to inspect metrics."
        >
          <div className="toolbar mt-4">
            <label className="search">
              <Icon i={9} />

              <input
                aria-label="Search artist profile"
                placeholder="Search artist or genre…"
                value={artistQuery}
                onChange={(e) => setArtistQuery(e.target.value)}
              />
            </label>

            {artistQuery && (
              <button onClick={() => setArtistQuery('')}>
                Clear
              </button>
            )}
          </div>

          <div className="grid-cards mt-4">
            <div className="details">
              <div className="eyebrow">
                MATCHING ARTISTS ({filteredDirectory.length})
              </div>

              {filteredDirectory.length > 0 ? (
                filteredDirectory.slice(0, 8).map((artist) => (
                  <button
                    key={artist.id}
                    onClick={() => setSelectedArtistId(artist.id)}
                  >
                    <strong>{artist.name}</strong>{' '}
                    <span className="sub">
                      · {artist.primary_genre}
                    </span>
                  </button>
                ))
              ) : (
                <p className="empty">
                  No artist matches that search.
                </p>
              )}
            </div>

            <div className="details">
              <div className="eyebrow">ARTIST DETAIL</div>

              {selectedArtist ? (
                <>
                  <h2>{selectedArtist.name}</h2>

                  <p className="sub">
                    {selectedArtist.type} · {selectedArtist.primary_genre}
                  </p>

                  <p>
                    Active period: {selectedArtist.debut_year ?? '—'}–
                    {selectedArtist.latest_year ?? '—'}
                  </p>

                  <p>
                    Total works: {selectedArtist.total_works ?? 0} (
                    {selectedArtist.notable_works ?? 0} notable ·{' '}
                    {selectedArtist.notable_rate ?? 0}%)
                  </p>

                  <p>
                    Collaborators: {selectedArtist.collaborator_count ?? 0}
                  </p>

                  <p>
                    Influenced others: {selectedArtist.influenced_others ?? 0}
                  </p>
                </>
              ) : (
                <p className="empty">
                  Select an artist to inspect details.
                </p>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* 4. Artist Influence & Collaboration Analysis */}
      <div className="grid-cards mt-4">
        <Card
          title="Top Influential Artists"
          sub="Influenced others · top 10 (click to inspect)"
        >
          {safeArtists.length > 0 ? (
            <LollipopChart
              items={safeArtists.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.influenced_others || 0),
              ])}
              onPick={handlePickArtistByName}
            />
          ) : (
            <p className="empty">
              No matching artists found.
            </p>
          )}
        </Card>

        <Card
          title="Top Collaborative Artists"
          sub="Number of collaborators · top 10 (click to inspect)"
        >
          {safeCollaborators.length > 0 ? (
            <DotPlot
              items={safeCollaborators.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.collaborator_count || 0),
              ])}
              onPick={handlePickArtistByName}
            />
          ) : (
            <p className="empty">
              No collaborator data available.
            </p>
          )}
        </Card>

        {/* Sailor Shift Profile */}
        <Card
          title="Sailor Shift Profile"
          sub="Artist profile and composition of recorded works"
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '20px',
              marginTop: '20px',
              alignItems: 'center',
            }}
          >
            {/* Profile statistics */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '20px 12px',
              }}
            >
              <div>
                <p className="sub">Total works</p>
                <strong>{totalWorks.toLocaleString()}</strong>
              </div>

              <div>
                <p className="sub">Notable works</p>
                <strong>{notableWorks.toLocaleString()}</strong>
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

            {/* Donut chart */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  width: '112px',
                  height: '112px',
                  borderRadius: '50%',
                  background:
                    totalWorks > 0
                      ? `conic-gradient(
                          #508bff 0% ${notablePercentage}%,
                          #263247 ${notablePercentage}% 100%
                        )`
                      : '#263247',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: '76px',
                    height: '76px',
                    borderRadius: '50%',
                    background: '#111827',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <strong style={{ fontSize: '20px' }}>
                    {totalWorks.toLocaleString()}
                  </strong>

                  <span
                    style={{
                      fontSize: '10px',
                      color: '#94a3b8',
                    }}
                  >
                    Total works
                  </span>
                </div>
              </div>

              <div style={{ minWidth: '110px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      width: '9px',
                      height: '9px',
                      borderRadius: '50%',
                      background: '#508bff',
                    }}
                  />

                  <div>
                    <p className="sub">Notable</p>
                    <strong>{notablePercentage.toFixed(1)}%</strong>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                  }}
                >
                  <span
                    style={{
                      width: '9px',
                      height: '9px',
                      borderRadius: '50%',
                      background: '#263247',
                    }}
                  />

                  <div>
                    <p className="sub">Other works</p>
                    <strong>{otherPercentage.toFixed(1)}%</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Sailor Shift collaborators */}
        <Card
          title="Sailor Shift Collaborators"
          sub="Relative contribution of each collaborator"
        >
          {sailorCollaborators.length > 0 ? (
            <Treemap
              items={sailorCollaborators.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.count || 0),
              ])}
            />
          ) : (
            <p className="empty">
              No Sailor Shift collaborators found.
            </p>
          )}
        </Card>
      </div>

      {/* 5. Sailor Shift Impact Analysis */}
      <SailorImpactSection sailorData={data?.q1_sailor} />
    </>
  )
}
