import { useEffect, useState } from 'react'
import { productApi } from '../../api/products.js'
import { formatPrice } from '../../utils/formatPrice'

export default function ProviderOverview() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productApi.mine().then(setProducts).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-ink-300">Memuat dashboard...</p>

  // Catatan: "Total Booking", "Pendapatan", dan "Request Masuk" di bawah ini masih
  // berupa ringkasan sederhana dari data yang tersedia di frontend. Untuk laporan
  // pendapatan yang akurat, tambahkan endpoint agregasi booking per-provider di backend.
  const stats = [
    { label: 'Produk Aktif', value: products.filter((p) => p.isActive).length },
    { label: 'Total Produk', value: products.length },
    { label: 'Rating Rata-rata', value: products.length ? (products.reduce((a, p) => a + p.rating, 0) / products.length).toFixed(1) : '-' }
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-card border border-ink-100 p-4">
            <p className="text-xl font-extrabold text-primary-700">{s.value}</p>
            <p className="mt-0.5 text-xs text-ink-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-card border border-ink-100 p-5">
        <h3 className="mb-3 text-sm font-bold text-ink-900">Produk Saya</h3>
        {products.length === 0 ? (
          <p className="text-sm text-ink-300">Belum ada produk. Tambahkan pakaian pertamamu.</p>
        ) : (
          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <img src={p.images?.[0]} alt={p.name} className="h-12 w-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink-900">{p.name}</p>
                  <p className="text-xs text-ink-500">{formatPrice(p.pricePerDay)}/hari</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
