import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterPanel from '../components/FilterPanel.jsx'
import Drawer from '../components/Drawer.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { ProductGridSkeleton } from '../components/Skeleton.jsx'
import Button from '../components/Button.jsx'
import { Select } from '../components/FormFields.jsx'
import { categories } from '../data/mockData'
import { productApi } from '../api/products.js'

const defaultFilters = {
  category: '',
  sizes: [],
  colors: [],
  location: '',
  maxPrice: 400000,
  rating: 'Semua',
  availability: 'Semua'
}

const sortOptions = [
  { value: 'relevan', label: 'Relevan' },
  { value: 'terbaru', label: 'Terbaru' },
  { value: 'harga-rendah', label: 'Harga Terendah' },
  { value: 'harga-tinggi', label: 'Harga Tertinggi' },
  { value: 'rating', label: 'Rating Tertinggi' }
]

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState(defaultFilters)
  const [sort, setSort] = useState(searchParams.get('urutkan') || 'relevan')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [results, setResults] = useState({ loading: true, error: '', items: [], total: 0 })

  const kategoriParam = searchParams.get('kategori')
  const lokasiParam = searchParams.get('lokasi')
  const temaParam = searchParams.get('tema')

  useEffect(() => {
    if (kategoriParam) {
      const cat = categories.find((c) => c.id === kategoriParam)
      if (cat) setFilters((prev) => ({ ...prev, category: cat.name }))
    }
    if (lokasiParam) {
      setFilters((prev) => ({ ...prev, location: lokasiParam }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Debounce request agar tidak spam API setiap ketikan
  useEffect(() => {
    const timeout = setTimeout(() => {
      setResults((prev) => ({ ...prev, loading: true, error: '' }))
      const categoryObj = categories.find((c) => c.name === filters.category)

      productApi.list({
        q: query || temaParam || undefined,
        category: categoryObj?.id,
        location: filters.location,
        sizes: filters.sizes.length ? filters.sizes.join(',') : undefined,
        colors: filters.colors.length ? filters.colors.join(',') : undefined,
        maxPrice: filters.maxPrice,
        minRating: filters.rating === '4.5+' ? 4.5 : filters.rating === '4.0+' ? 4.0 : undefined,
        sort,
        limit: 40
      })
        .then((res) => setResults({ loading: false, error: '', items: res.items, total: res.total }))
        .catch((err) => setResults({ loading: false, error: err.message, items: [], total: 0 }))
    }, 350)

    return () => clearTimeout(timeout)
  }, [query, filters, sort, temaParam])

  const activeFilterCount =
    (filters.category ? 1 : 0) + filters.sizes.length + filters.colors.length +
    (filters.location ? 1 : 0) + (filters.rating !== 'Semua' ? 1 : 0) + (filters.availability !== 'Semua' ? 1 : 0)

  const handleReset = () => {
    setFilters(defaultFilters)
    setQuery('')
    setSort('relevan')
    setSearchParams({})
  }

  const { loading, error, items, total } = results

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-pill border border-ink-100 bg-surface-card px-4 py-2.5 shadow-soft sm:max-w-md">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A90A3" strokeWidth="2" className="shrink-0">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, tema, atau karakter"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-300"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-1.5 rounded-pill border border-ink-100 bg-surface-card px-4 py-2.5 text-sm font-medium text-ink-700 lg:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            Filter{activeFilterCount > 0 && ` (${activeFilterCount})`}
          </button>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} className="w-auto min-w-[150px]">
            {sortOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 rounded-card border border-ink-100 bg-surface-card p-5">
            <h3 className="mb-4 text-sm font-bold text-ink-900">Filter</h3>
            <FilterPanel filters={filters} setFilters={setFilters} onReset={handleReset} />
          </div>
        </aside>

        <div>
          {error ? (
            <EmptyState title="Gagal memuat produk" description={error} icon="⚠️" />
          ) : (
            <>
              <p className="mb-3 text-sm text-ink-500">{loading ? 'Mencari...' : `${total} pakaian ditemukan`}</p>
              {loading ? (
                <ProductGridSkeleton count={8} />
              ) : items.length ? (
                <ProductGrid products={items} cols="grid-cols-2 md:grid-cols-3 xl:grid-cols-4" />
              ) : (
                <EmptyState
                  title="Belum ada pakaian yang sesuai"
                  description="Coba ubah filter atau kata kunci pencarianmu."
                  actionLabel="Reset Filter"
                  onAction={handleReset}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filter Pakaian"
        footer={
          <div className="flex gap-2">
            <Button variant="outline" full onClick={handleReset}>Reset</Button>
            <Button full onClick={() => setDrawerOpen(false)}>Terapkan</Button>
          </div>
        }
      >
        <FilterPanel filters={filters} setFilters={setFilters} onReset={handleReset} />
      </Drawer>
    </div>
  )
}
