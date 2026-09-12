import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import CategoryRail from '../components/CategoryRail.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { ProductGridSkeleton } from '../components/Skeleton.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { categories, occasions, trustPoints, howItWorks } from '../data/mockData'
import { productApi } from '../api/products.js'

export default function Home() {
  const [state, setState] = useState({ loading: true, error: '', products: [] })

  useEffect(() => {
    let active = true
    productApi.list({ limit: 40 })
      .then((res) => {
        if (active) setState({ loading: false, error: '', products: res.items })
      })
      .catch((err) => {
        if (active) setState({ loading: false, error: err.message, products: [] })
      })
    return () => { active = false }
  }, [])

  const { loading, error, products } = state

  const recommended = products.slice(0, 10)
  const nearby = products.filter((p) => p.location.includes('Jakarta')).slice(0, 8)
  const popular = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8)
  const newest = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8)

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      {/* Compact hero — headline + search, no big marketing banner */}
      <section className="mb-6 rounded-card bg-gradient-to-br from-primary-600 to-primary-800 p-5 text-white sm:p-8">
        <h1 className="max-w-lg text-xl font-extrabold leading-snug sm:text-3xl">
          Sewa outfit yang kamu cari, tanpa harus membeli
        </h1>
        <p className="mt-2 max-w-md text-sm text-primary-100 sm:text-base">
          Temukan pakaian untuk acara, karakter, tema, dan kebutuhan spesialmu dari penyedia terpercaya di sekitarmu.
        </p>
        <div className="mt-5">
          <SearchBar />
        </div>
      </section>

      {/* Category */}
      <section className="mb-8">
        <CategoryRail categories={categories} />
      </section>

      {error && (
        <div className="mb-8">
          <EmptyState
            title="Gagal memuat produk"
            description={error}
            icon="⚠️"
          />
        </div>
      )}

      {loading ? (
        <div className="mb-9">
          <SectionHeader title="Rekomendasi Untuk Kamu" />
          <ProductGridSkeleton />
        </div>
      ) : !error && (
        <>
          {/* Rekomendasi Untuk Kamu — utama */}
          <section className="mb-9">
            <SectionHeader title="Rekomendasi Untuk Kamu" subtitle="Dipilih berdasarkan tren dan popularitas" viewAllTo="/cari" />
            <ProductGrid products={recommended} />
          </section>

          {/* Populer di Sekitarmu */}
          {nearby.length > 0 && (
            <section className="mb-9">
              <SectionHeader title="Populer di Sekitarmu" subtitle="Mudah diambil, dekat dari lokasimu" viewAllTo="/cari?lokasi=Jakarta" />
              <ProductGrid products={nearby} />
            </section>
          )}

          {/* Sedang Populer */}
          <section className="mb-9">
            <SectionHeader title="Sedang Populer" subtitle="Rating tertinggi minggu ini" viewAllTo="/cari?urutkan=rating" />
            <ProductGrid products={popular} badgeFor={() => ({ label: 'Banyak Disewa', tone: 'primary' })} />
          </section>

          {/* Baru Ditambahkan */}
          <section className="mb-9">
            <SectionHeader title="Baru Ditambahkan" subtitle="Baru masuk ke katalog" viewAllTo="/cari?urutkan=terbaru" />
            <ProductGrid products={newest} badgeFor={() => ({ label: 'Baru', tone: 'gold' })} />
          </section>
        </>
      )}

      {/* Berdasarkan Kebutuhan */}
      <section className="mb-9">
        <SectionHeader title="Cari Berdasarkan Acara" />
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {occasions.map((occ) => (
            <Link
              key={occ}
              to={`/cari?tema=${encodeURIComponent(occ)}`}
              className="shrink-0 rounded-pill border border-ink-100 bg-surface-card px-4 py-2 text-sm font-medium text-ink-700 hover:border-primary-300 hover:text-primary-700"
            >
              {occ}
            </Link>
          ))}
        </div>
      </section>

      {/* Request Pakaian — secondary feature */}
      <section className="mb-9 flex flex-col items-center gap-4 rounded-card bg-primary-50 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h3 className="text-lg font-bold text-ink-900">Belum menemukan pakaian yang kamu cari?</h3>
          <p className="mt-1 text-sm text-ink-500">Buat request dan biarkan penyedia di sekitarmu menawarkan pakaian yang sesuai.</p>
        </div>
        <Link
          to="/request"
          className="shrink-0 rounded-pill bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          Buat Request
        </Link>
      </section>

      {/* How it works — compact */}
      <section className="mb-9">
        <SectionHeader title="Sewa Pakaian Jadi Lebih Mudah" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {howItWorks.map((step) => (
            <div key={step.step} className="rounded-card border border-ink-100 bg-surface-card p-4 text-center">
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                {step.step}
              </div>
              <p className="text-sm font-semibold text-ink-900">{step.title}</p>
              <p className="mt-0.5 text-xs text-ink-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & safety — compact */}
      <section>
        <SectionHeader title="Sewa dengan Lebih Aman" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {trustPoints.map((t) => (
            <div key={t.title} className="rounded-card border border-ink-100 bg-surface-card p-4">
              <p className="text-sm font-semibold text-ink-900">{t.title}</p>
              <p className="mt-0.5 text-xs text-ink-500">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
