
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import PageIntro from './components/PageIntro'
import Filters from './components/Filters'

function App() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [year, setYear] = useState('All years')
  const [genre, setGenre] = useState('All genres')
  const [notice, setNotice] = useState('')

  const genres = [
    { genre: 'Rock' },
    { genre: 'Pop' },
    { genre: 'Jazz' },
    { genre: 'Hip Hop' }
  ]

  const reset = () => {
    setSearch('')
    setYear('All years')
    setGenre('All genres')
    setNotice('')
  }

  const exportCsv = () => {
    setNotice('CSV export will be connected when the dataset is integrated.')
  }

  return (
    <div className="shell">
      <Sidebar
        page={page}
        setPage={setPage}
        setNotice={setNotice}
      />

      <main>
        <Header page={page} />

        <div className="content">
          <PageIntro page={page} />

          <Filters
            search={search}
            setSearch={setSearch}
            year={year}
            setYear={setYear}
            yearOptions={[
              'All years',
              '1960s',
              '1970s',
              '1980s',
              '1990s',
              '2000s',
              '2010s',
              '2020s'
            ]}
            genre={genre}
            setGenre={setGenre}
            genres={genres}
            reset={reset}
            exportCsv={exportCsv}
          />

          {notice && (
            <p className="sub">{notice}</p>
          )}

          <section className="panel">
            <h2>Dashboard Shell Preview</h2>
            <p className="sub">
              This preview contains the dashboard navigation,
              header, page introduction, and filters.
            </p>
            <p className="sub">
              Dashboard page selected: {page + 1}
            </p>
          </section>

          <footer>
            MUSIC INSIGHT
            <span>
              VAST Challenge 2025 · Mini-Challenge 1
            </span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
