import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ compact = false }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (location) params.set('lokasi', location)
    navigate(`/cari?${params.toString()}`)
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex items-center gap-2 rounded-pill border border-ink-100 bg-surface-card px-4 py-2.5 shadow-soft">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A90A3" strokeWidth="2" className="shrink-0">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Mau sewa pakaian apa?"
          className="w-full bg-transparent text-sm outline-none placeholder:text-ink-300"
        />
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-card bg-surface-card p-3 shadow-card sm:p-4">
      <div className="grid gap-2 sm:grid-cols-[2fr_1fr_auto]">
        <div className="flex items-center gap-2 rounded-pill border border-ink-100 px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A90A3" strokeWidth="2" className="shrink-0">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nama pakaian, tema, atau karakter"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-300"
          />
        </div>
        <div className="flex items-center gap-2 rounded-pill border border-ink-100 px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A90A3" strokeWidth="2" className="shrink-0">
            <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
            <circle cx="12" cy="11" r="2.2" />
          </svg>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Lokasi"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-300"
          />
        </div>
        <button
          type="submit"
          className="rounded-pill bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Cari
        </button>
      </div>
    </form>
  )
}
