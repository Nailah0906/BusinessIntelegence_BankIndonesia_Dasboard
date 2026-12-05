import { useState, type ReactNode } from 'react'
import { nodeTypes, typeLabels, colors } from '../dashboardConstants'
import type { Obj } from '../dashboardConstants'

export { pages, titles, nodeTypes, typeLabels, colors } from '../dashboardConstants'

const iconPaths = [
  'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  'M6 6l12 12M6 18L18 6M3 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  'M3 17l5-5 4 3 8-10M15 5h5v5',
  'M3 21h18M5 21V8l7-5 7 5v13M9 11v2m6-2v2m-6 3v2m6-2v2',
  'M4 7h16M4 17h16M8 4v6m8 4v6',
  'M3 12h4l3-7 4 14 3-7h4',
  'M5 7l7-4 7 4v10l-7 4-7-4zM5 7l7 4 7-4m-7 4v10',
  'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',
  'M11 3v12m-4-4 4 4 4-4M4 16v5h14v-5',
  'M10 4a6 6 0 1 0 0 12 6 6 0 1 0 0-12m5 11 5 5'
]

export function Icon({ i, size = 18 }: { i: number; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[i]} />
    </svg>
  )
}

export function Card({
  title,
  sub,
  children
}: {
  title: string
  sub: string
  children: ReactNode
}) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
      {children}
    </section>
  )
}

export function Select({
  label,
  value,
  onChange,
  options
}: {
  label: string
  value: string
  onChange: (s: string) => void
  options: string[]
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {options.map(x => (
        <option key={x}>{x}</option>
      ))}
    </select>
  )
}

export function Bars({
  items,
  onPick
}: {
  items: [string, number][]
  onPick?: (s: string) => void
}) {
  const max = Math.max(1, ...items.map(x => x[1]))

  return (
    <div className="bars">
      {items.map(([name, n], i) => (
        <button
          key={name}
          disabled={!onPick}
          onClick={() => onPick?.(name)}
          title={`${name}: ${n}`}
        >
          <span>{name}</span>
          <i>
            <b
              style={{
                width: `${(n / max) * 100}%`,
                background: i === 0 ? '#508bff' : undefined
              }}
            />
          </i>
          <strong>{n.toLocaleString()}</strong>
        </button>
      ))}
    </div>
  )
}

export function LineChart({
  items,
  valueKey = 'total',
  labelKey = 'year'
}: {
  items: Obj[]
  valueKey: string
  labelKey: string
}) {
  if (!items.length) {
    return <p className="empty">No data for this selection.</p>
  }

  const vals = items.map(x => Number(x[valueKey] || 0))
  const max = Math.max(1, ...vals)
  const w = 500
  const h = 190

  const pts = vals.map((v, i) => [
    35 + (i * (w - 70)) / Math.max(1, vals.length - 1),
    145 - (v / max) * 115
  ])

  const labelIndices = [
    0,
    Math.floor((items.length - 1) / 3),
    Math.floor(((items.length - 1) * 2) / 3),
    items.length - 1
  ]

  return (
    <svg
      className="plot"
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`${valueKey} by ${labelKey}`}
    >
      {[0, 1, 2, 3].map(i => (
        <g key={i}>
          <path
            d={`M35 ${145 - i * 38}H${w - 15}`}
            stroke="#263247"
            strokeDasharray="4 4"
          />
          <text x="28" y={149 - i * 38} textAnchor="end">
            {Math.round((max * i) / 3)}
          </text>
        </g>
      ))}

      <polyline
        points={pts.map(p => p.join(',')).join(' ')}
        fill="none"
        stroke="#508bff"
        strokeWidth="2.5"
      />

      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#508bff">
          <title>
            {items[i][labelKey]}: {vals[i]}
          </title>
        </circle>
      ))}

      {labelIndices.map(i => (
        <text key={i} x={pts[i][0]} y="176" textAnchor="middle">
          {items[i][labelKey]}
        </text>
      ))}
    </svg>
  )
}

export function Graph({
  nodes,
  links
}: {
  nodes: Obj[]
  links: Obj[]
}) {
  const [picked, setPicked] = useState<number>(
    nodes.find(n => n.role === 'focus')?.id ?? nodes[0]?.id
  )
  const [q, setQ] = useState('')

  const center = nodes.find(n => n.id === picked)

  const visible = nodes.filter(
    n => !q || String(n.name).toLowerCase().includes(q.toLowerCase())
  )

  const nodeById = new Map(nodes.map(n => [n.id, n]))

  const edges = links.filter(
    e => nodeById.has(e.source) && nodeById.has(e.target)
  )

  const related = edges.filter(
    e => e.source === picked || e.target === picked
  )

  const positions = new Map(
    visible.map((n, i) => {
      const a = i * 2.39996
      const r = 20 + Math.sqrt(i / Math.max(1, visible.length)) * 130

      return [
        n.id,
        n.id === picked
          ? [310, 165]
          : [310 + Math.cos(a) * r * 1.55, 165 + Math.sin(a) * r]
      ]
    })
  )

  return (
    <Card
      title="Knowledge graph · Sailor Shift"
      sub="Real ego-network extracted from the MC1 graph summary. Select a node to inspect its connections."
    >
      <div className="toolbar mt-4">
        <input
          aria-label="Search graph node"
          placeholder="Search entities…"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </div>

      <div className="graph-layout">
        <div className="graph">
          <svg
            viewBox="0 0 620 330"
            role="img"
            aria-label="Sailor Shift ego network"
          >
            {edges.map((e, i) => {
              const a = positions.get(e.source)
              const b = positions.get(e.target)

              return a && b ? (
                <line
                  key={i}
                  x1={a[0]}
                  y1={a[1]}
                  x2={b[0]}
                  y2={b[1]}
                  stroke="#5c7fba"
                  opacity=".5"
                >
                  <title>
                    {e.relation} · weight {e.weight}
                  </title>
                </line>
              ) : null
            })}

            {visible.map(n => {
              const p = positions.get(n.id)!
              const type = nodeTypes.indexOf(n.type)

              return (
                <g
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${n.name}`}
                  onClick={() => setPicked(n.id)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setPicked(n.id)
                    }
                  }}
                >
                  <circle
                    cx={p[0]}
                    cy={p[1]}
                    r="20"
                    fill="transparent"
                  />

                  <circle
                    cx={p[0]}
                    cy={p[1]}
                    r={n.id === picked ? 13 : 7}
                    fill={colors[Math.max(0, type)]}
                    stroke={n.id === picked ? 'white' : '#0b1120'}
                    strokeWidth="2"
                  />

                  <title>
                    {n.name} · {n.type}
                  </title>

                  {(n.id === picked || n.role === 'focus') && (
                    <text
                      x={p[0]}
                      y={p[1] + 24}
                      textAnchor="middle"
                    >
                      {n.name}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <aside className="details">
          <div className="eyebrow">ENTITY DETAILS</div>

          {center ? (
            <>
              <h2>{center.name}</h2>
              <p className="sub">
                {typeLabels[center.type] || center.type} · {related.length} connections
              </p>

              <h3>Relationship summary</h3>

              {[...new Set(related.map(e => e.relation))].map(r => (
                <p key={r}>
                  {r}: {related.filter(e => e.relation === r).length}
                </p>
              ))}

              <h3>Connected entities</h3>

              {related.slice(0, 10).map((e, i) => {
                const id = e.source === picked ? e.target : e.source
                const n = nodeById.get(id)

                return n ? (
                  <button key={i} onClick={() => setPicked(id)}>
                    {n.name} <span className="sub">· {e.relation}</span>
                  </button>
                ) : null
              })}
            </>
          ) : (
            <p className="sub">Select an entity.</p>
          )}
        </aside>
      </div>

      <div className="legend flex flex-wrap gap-4">
        {nodeTypes.map((t, i) => (
          <span key={t}>
            <i style={{ background: colors[i] }} />
            {typeLabels[t]}
          </span>
        ))}
      </div>
    </Card>
  )
}