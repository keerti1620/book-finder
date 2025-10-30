import React, { useState, useEffect } from 'react'
import BookCard from './BookCard'
import { searchBooks } from '../services/api'

const PAGE_SIZE = 10

export default function BookFinder() {
  const [query, setQuery] = useState('')
  const [authorFilter, setAuthorFilter] = useState('')
  const [yearMin, setYearMin] = useState('')
  const [yearMax, setYearMax] = useState('')
  const [sortBy, setSortBy] = useState('relevance')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('bf_favorites')
    if (stored) setFavorites(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem('bf_favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (book) => {
    setFavorites(prev => {
      const exists = prev.find(b => b.key === book.key)
      if (exists) return prev.filter(b => b.key !== book.key)
      return [book, ...prev]
    })
  }

  const applyFilters = (items) => {
    let res = items.slice()
    if (authorFilter.trim()) {
      const q = authorFilter.toLowerCase()
      res = res.filter(b => (b.author_name || []).join(' ').toLowerCase().includes(q))
    }
    if (yearMin) {
      res = res.filter(b => b.first_publish_year && b.first_publish_year >= parseInt(yearMin,10))
    }
    if (yearMax) {
      res = res.filter(b => b.first_publish_year && b.first_publish_year <= parseInt(yearMax,10))
    }
    if (sortBy === 'title-asc') {
      res.sort((a,b)=> (a.title||'').localeCompare(b.title||''))
    } else if (sortBy === 'title-desc') {
      res.sort((a,b)=> (b.title||'').localeCompare(a.title||''))
    } else if (sortBy === 'year-asc') {
      res.sort((a,b)=> (a.first_publish_year||0) - (b.first_publish_year||0))
    } else if (sortBy === 'year-desc') {
      res.sort((a,b)=> (b.first_publish_year||0) - (a.first_publish_year||0))
    }
    return res
  }

  const handleSearch = async (e) => {
    e?.preventDefault()
    if (!query.trim()) {
      setError('Please enter a book title to search.')
      setBooks([])
      return
    }
    setLoading(true); setError(null); setPage(1)
    try {
      const results = await searchBooks(query.trim())
      setBooks(results)
    } catch (err) {
      console.error(err)
      setError('Network error or API error. Try again.')
      setBooks([])
    } finally { setLoading(false) }
  }

  const filtered = applyFilters(books)
  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const shown = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* 🔹 Heading */}
      <h1 className="text-4xl font-bold text-center text-indigo-700 mb-8">
        📚 Book Finder
      </h1>

      {/* 🔹 Main Layout */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Search + Filters + Results */}
        <section className="lg:col-span-3 space-y-4">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              value={query}
              onChange={(e)=>setQuery(e.target.value)}
              className="flex-1 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              placeholder="Search book title, e.g. 'Pride and Prejudice'"
              aria-label="Search"
            />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center text-sm text-slate-600">
            <span>Filters:</span>
            <input value={authorFilter} onChange={e=>setAuthorFilter(e.target.value)} placeholder="Filter by author" className="border rounded-md px-2 py-1" />
            <input value={yearMin} onChange={e=>setYearMin(e.target.value)} placeholder="Year min" className="w-24 border rounded-md px-2 py-1" />
            <input value={yearMax} onChange={e=>setYearMax(e.target.value)} placeholder="Year max" className="w-24 border rounded-md px-2 py-1" />
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="border rounded-md px-2 py-1">
              <option value="relevance">Relevance</option>
              <option value="title-asc">Title A → Z</option>
              <option value="title-desc">Title Z → A</option>
              <option value="year-desc">Year (new → old)</option>
              <option value="year-asc">Year (old → new)</option>
            </select>
          </div>

          {/* Results */}
          <div className="space-y-4 mt-4">
            {error && <div className="text-red-600">{error}</div>}
            {!error && total === 0 && (
              <div className="text-slate-500">No results. Try different keywords or remove filters.</div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              {shown.map(b => (
                <BookCard
                  key={b.key}
                  book={b}
                  onToggleFav={()=>toggleFavorite(b)}
                  isFav={!!favorites.find(x=>x.key===b.key)}
                />
              ))}
            </div>
          </div>

          {/* Pagination */}
          {total > 0 && (
            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-slate-600">
                {`Showing ${(page-1)*PAGE_SIZE + 1}–${Math.min(page*PAGE_SIZE, total)} of ${total}`}
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 border rounded-md" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
                <div className="px-3 py-1 border rounded-md">{page} / {pages}</div>
                <button className="px-3 py-1 border rounded-md" onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages}>Next</button>
              </div>
            </div>
          )}
        </section>

        {/* Favorites + Tips */}
        <aside className="space-y-4">
          <div className="p-4 border rounded-md bg-slate-50">
            <h3 className="font-medium">Favorites</h3>
            <p className="text-sm text-slate-600">Saved to browser localStorage — persists across reloads.</p>
            <div className="mt-3 space-y-3 max-h-64 overflow-auto">
              {favorites.length===0 && <div className="text-sm text-slate-500">No favorites yet.</div>}
              {favorites.map(f=> (
                <div key={f.key} className="flex items-start gap-2">
                  <img src={f.cover_i ? `https://covers.openlibrary.org/b/id/${f.cover_i}-S.jpg` : ''} alt="" className="w-10 h-14 object-cover rounded" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{f.title}</div>
                    <div className="text-xs text-slate-600">{(f.author_name||[]).join(', ')}</div>
                  </div>
                  <button title="Remove" className="text-red-500 text-sm" onClick={()=>toggleFavorite(f)}>Remove</button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border rounded-md bg-slate-50">
            <h3 className="font-medium">Quick tips</h3>
            <ul className="text-sm text-slate-600 list-disc pl-4 mt-2 space-y-1">
              <li>Try short titles or author names.</li>
              <li>Use year filters to narrow results.</li>
              <li>Favorites store all details locally.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
