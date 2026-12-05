
import { Icon, Select } from './DashboardPrimitives'

type Props = {
  search: string
  setSearch: (v: string) => void
  year: string
  setYear: (v: string) => void
  yearOptions: string[]
  genre: string
  setGenre: (v: string) => void
  genres: any[]
  reset: () => void
  exportCsv: () => void
}

export default function Filters({
  search,
  setSearch,
  year,
  setYear,
  yearOptions,
  genre,
  setGenre,
  genres,
  reset,
  exportCsv
}: Props) {
  return (
    <>
      <div className="toolbar filters">
        <label className="search">
          <Icon i={9} />
          <input
            aria-label="Search dashboard"
            placeholder="Search artists, genres, labels, years…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </label>

        <Select
          label="Release decade"
          value={year}
          onChange={setYear}
          options={yearOptions}
        />

        <Select
          label="Genre"
          value={genre}
          onChange={setGenre}
          options={[
            'All genres',
            ...genres.map(x => String(x.genre))
          ]}
        />

        <button onClick={reset}>Reset</button>

        <button className="export" onClick={exportCsv}>
          <Icon i={8} /> Export CSV
        </button>
      </div>
    </>
  )
}
