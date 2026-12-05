import { Card, Bars } from './DashboardPrimitives'

export default function SailorImpactSection({ sailorData }) {
  const influencedBy = Array.isArray(sailorData?.influenced_by)
    ? sailorData.influenced_by
    : []
  const influencedDirect = Array.isArray(sailorData?.influenced_direct)
    ? sailorData.influenced_direct
    : []
  const collaboratorImpact = Array.isArray(sailorData?.collaborator_impact)
    ? sailorData.collaborator_impact
    : []

  return (
    <>
      {/* Pengaruh ke Sailor Shift (Q1a) & Pengaruh Langsung dari Sailor (Q1b) */}
      <div className="grid-cards mt-4">
        <Card
          title="Influenced Sailor Shift"
          sub="Top artists inspiring Sailor Shift (Q1a)"
        >
          {influencedBy.length > 0 ? (
            <Bars
              items={influencedBy.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.count || 0),
              ])}
            />
          ) : (
            <p className="empty">No influence source data available.</p>
          )}
        </Card>

        <Card
          title="Directly Influenced by Sailor Shift"
          sub="Artists influenced directly · 1-hop (Q1b)"
        >
          {influencedDirect.length > 0 ? (
            <Bars
              items={influencedDirect.slice(0, 10).map((artist) => [
                String(artist.name),
                Number(artist.count || 0),
              ])}
            />
          ) : (
            <p className="empty">No directly influenced artists found.</p>
          )}
        </Card>
      </div>

      {/* Dampak Kolaborasi Sebelum vs Sesudah (Q1c) */}
      <div className="mt-4">
        <Card
          title="Sailor Shift Collaborator Impact"
          sub="Works before vs after first collaboration (Q1c)"
        >
          {collaboratorImpact.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Collaborator</th>
                    <th>Role</th>
                    <th>First collab</th>
                    <th>Works before</th>
                    <th>Works after</th>
                    <th>After (non-Sailor)</th>
                    <th>Oceanus Folk after</th>
                  </tr>
                </thead>
                <tbody>
                  {collaboratorImpact.slice(0, 10).map((item) => (
                    <tr key={item.id ?? item.name}>
                      <td>{item.name}</td>
                      <td>{item.is_bandmate ? 'Bandmate' : 'Collaborator'}</td>
                      <td>{item.first_collab_year ?? '—'}</td>
                      <td>{item.works_before ?? 0}</td>
                      <td>{item.works_after ?? 0}</td>
                      <td>{item.works_after_non_sailor ?? 0}</td>
                      <td>{item.of_works_after ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="empty">No collaborator impact data available.</p>
          )}
        </Card>
      </div>
    </>
  )
}