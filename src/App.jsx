
import { useState } from 'react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import PageIntro from './components/PageIntro'
import Filters from './components/Filters'
import MusicPlayer from './components/MusicPlayer'

import HomePage from './pages/HomePage'
import Overview from './pages/Overview'
import ArtistRelationships from './pages/ArtistRelationships'
import MusicPopularity from './pages/MusicPopularity'
import RecordLabels from './pages/RecordLabels'

import dashboardData from './data/dashboard_data.json'
import { typeLabels } from './dashboardConstants'

function App() {
  const [page, setPage] = useState(0)
  const [showHome, setShowHome] = useState(true)

  const [search, setSearch] = useState('')
  const [year, setYear] = useState('All years')
  const [genre, setGenre] = useState('All genres')
  const [notice, setNotice] = useState('')

  const data = dashboardData
  const meta = data.meta
  const genres = data.overview.genres || []

  // Navigate from Home to the selected dashboard page
  const handlePageChange = nextPage => {
    setPage(nextPage)
    setShowHome(false)
    setNotice('')
  }

  // Open dashboard from Home
  const exploreDashboard = () => {
    setPage(0)
    setShowHome(false)
    setNotice('')
  }

  const yearOptions = ['All years']
  const startDecade = Math.floor(meta.year_range[0] / 10) * 10
  const endDecade = Math.floor(meta.year_range[1] / 10) * 10

  for (
    let decade = startDecade;
    decade <= endDecade;
    decade += 10
  ) {
    yearOptions.push(`${decade}s`)
  }

  const searchText = search.trim().toLowerCase()

  const filteredProduction = data.overview.yearly_production.filter(
    item => {
      if (year === 'All years') return true

      const selectedDecade = Number(year.slice(0, 4))

      return (
        Math.floor(Number(item.year) / 10) * 10 ===
        selectedDecade
      )
    }
  )

  const filteredGenres = genres.filter(item => {
    const matchesGenre =
      genre === 'All genres' ||
      item.genre === genre

    const matchesSearch =
      !searchText ||
      item.genre.toLowerCase().includes(searchText)

    return matchesGenre && matchesSearch
  })

  const topGenre = [...filteredGenres]
    .sort(
      (a, b) =>
        Number(b.total_works) - Number(a.total_works)
    )
    .slice(0, 10)

  const artistList = (
    data.industry_artists.top_influential || []
  ).filter(artist => {
    const matchesGenre =
      genre === 'All genres' ||
      artist.primary_genre === genre

    const matchesSearch =
      !searchText ||
      (artist.name || '').toLowerCase().includes(searchText) ||
      (artist.primary_genre || '').toLowerCase().includes(searchText)

    return matchesGenre && matchesSearch
  })

  const nodeCounts = Object.entries(meta.node_types).map(
    ([type, count]) => [
      typeLabels[type] || type,
      Number(count),
    ]
  )

  const reset = () => {
    setSearch('')
    setYear('All years')
    setGenre('All genres')
    setNotice('')
  }

  // Export the current page's data as CSV
  const exportCsv = () => {
    let rows = []
    let filename = 'music-insight'

    if (page === 0) {
      filename = 'music-insight-overview'

      rows = filteredGenres.map(item => ({
        Genre: item.genre,
        Songs: item.songs,
        Albums: item.albums,
        'Total Works': item.total_works,
        'Notable Works': item.notable_works,
        'Notable Rate': item.notable_rate,
      }))
    }

    if (page === 1) {
      filename = 'music-insight-artists'

      rows = artistList.map(artist => ({
        Name: artist.name,
        'Primary Genre': artist.primary_genre,
        'Total Works': artist.total_works,
        'Influence Score': artist.influence_score,
      }))
    }

    if (page === 2) {
      filename = 'music-insight-popularity'

      rows = filteredGenres.map(item => ({
        Genre: item.genre,
        Songs: item.songs,
        Albums: item.albums,
        'Total Works': item.total_works,
        'Notable Works': item.notable_works,
        'Notable Rate': item.notable_rate,
      }))
    }

    if (page === 3) {
      filename = 'music-insight-record-labels'

      rows = (
        data.record_labels.top_overall || []
      ).filter(label => {
        const matchesSearch =
          !searchText ||
          (label.name || '').toLowerCase().includes(searchText) ||
          (label.top_genre || '').toLowerCase().includes(searchText)

        const matchesGenre =
          genre === 'All genres' ||
          label.top_genre === genre

        let matchesYear = true

        if (year !== 'All years') {
          const selectedDecade = Number(year.slice(0, 4))
          const decadeEnd = selectedDecade + 9

          const firstYear = Number(label.first_year || 0)
          const latestYear = Number(label.latest_year || 0)

          matchesYear =
            firstYear <= decadeEnd &&
            latestYear >= selectedDecade
        }

        return matchesSearch && matchesGenre && matchesYear
      }).map(label => ({
        Label: label.name,
        'Total Works': label.total_works,
        'Notable Works': label.notable_works,
        'Notable Rate': label.notable_rate,
        Recorded: label.recorded_count,
        Distributed: label.distributed_count,
        'First Year': label.first_year,
        'Latest Year': label.latest_year,
        'Top Genre': label.top_genre,
      }))
    }

    if (!rows.length) {
      setNotice('Tidak ada data untuk diekspor.')
      return
    }

    const headers = Object.keys(rows[0])

    const escapeCsv = value => {
      if (value === null || value === undefined) {
        return ''
      }

      const text = String(value)

      return `"${text.replace(/"/g, '""')}"`
    }

    const csvContent = [
      headers.map(escapeCsv).join(','),
      ...rows.map(row =>
        headers
          .map(header => escapeCsv(row[header]))
          .join(',')
      ),
    ].join('\r\n')

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      {
        type: 'text/csv;charset=utf-8;',
      }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${filename}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)

    setNotice(`CSV berhasil diekspor: ${filename}.csv`)
  }

  return (
    <div className={`dashboard ${showHome ? 'home-mode' : ''}`}>
      {/* Sidebar hanya muncul di dashboard */}
      {!showHome && (
        <Sidebar
          page={page}
          setPage={handlePageChange}
          setNotice={setNotice}
        />
      )}

      <main className="main-content">
        {!showHome && <Header page={page} />}

        <div className={showHome ? 'home-content-wrapper' : 'page-content'}>
          {showHome ? (
            <HomePage onExplore={exploreDashboard} />
          ) : (
            <>
              <PageIntro page={page} />

              <Filters
                search={search}
                setSearch={setSearch}
                year={year}
                setYear={setYear}
                yearOptions={yearOptions}
                genre={genre}
                setGenre={setGenre}
                genres={genres}
                reset={reset}
                exportCsv={exportCsv}
              />

              {notice && (
                <p className="sub">{notice}</p>
              )}

              {page === 0 && (
                <Overview
                  meta={meta}
                  nodeCounts={nodeCounts}
                  topGenre={topGenre}
                  filteredProduction={filteredProduction}
                  artistList={artistList}
                  setGenre={setGenre}
                  setSearch={setSearch}
                  setPage={handlePageChange}
                />
              )}

              {page === 1 && (
                <ArtistRelationships
                  data={data}
                  meta={meta}
                  artistList={artistList}
                  collaborators={
                    data.industry_artists.top_collaborative
                  }
                />
              )}

              {page === 2 && (
                <MusicPopularity
                  data={data}
                  genre={genre}
                  search={search}
                  year={year}
                />
              )}

              {page === 3 && (
                <RecordLabels
                  data={data}
                  search={search}
                />
              )}

              <footer>
                MUSIC INSIGHT
                <span>
                  VAST Challenge 2025 · Mini-Challenge 1
                </span>
              </footer>
            </>
          )}
        </div>
      </main>

      {/* Music Player tetap tersedia di Home dan dashboard */}
      <MusicPlayer />
    </div>
  )
}

export default App
