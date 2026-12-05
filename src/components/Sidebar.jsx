import { Icon, pages } from './DashboardPrimitives'

export default function Sidebar({ page, setPage, setNotice }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="mark">
          <Icon i={5} size={25} />
        </div>

        <div>
          MUSIC <em>INSIGHT</em>
          <small>KNOWLEDGE GRAPH ANALYTICS</small>
        </div>
      </div>

      <div className="eyebrow nav-label">
        WORKSPACE
      </div>

      <nav aria-label="Dashboard">
        {pages.map((p, i) => (
          <button
            key={p}
            aria-current={page === i ? 'page' : undefined}
            className={page === i ? 'active' : ''}
            onClick={() => {
              setPage(i)
              setNotice('')
            }}
          >
            <Icon i={i} />
            <span>{p}</span>
          </button>
        ))}
      </nav>

      <div className="dataset">
        <div className="dataset-icon">
          <Icon i={6} />
        </div>

        <div>
          <strong>VAST Challenge 2025 MC1</strong>
          <p>Music Industry Knowledge Graph</p>
          <span>
            <i />
            Actual analysis summary
          </span>
        </div>
      </div>
    </aside>
  )
}