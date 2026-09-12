import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productApi } from '../../api/products.js'
import { formatPrice } from '../../utils/formatPrice'
import Badge from '../../components/Badge.jsx'
import Button from '../../components/Button.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function ProviderProducts() {
  const { showToast } = useApp()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productApi.mine().then(setProducts).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const removeProduct = async (id) => {
    try {
      await productApi.remove(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      showToast('Produk dihapus')
    } catch (err) {
      showToast(err.message || 'Gagal menghapus produk')
    }
  }

  if (loading) return <p className="text-sm text-ink-300">Memuat produk...</p>

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-ink-900">Produk Saya ({products.length})</h3>
        <Link to="/provider/products/tambah">
          <Button size="sm">+ Tambah Pakaian</Button>
        </Link>
      </div>

      {products.length === 0 ? (
        <EmptyState title="Belum ada produk" description="Tambahkan pakaian pertamamu untuk mulai disewakan." icon="👗" />
      ) : (
        <div className="overflow-hidden rounded-card border border-ink-100">
          {products.map((p, i) => (
            <div key={p.id} className={`flex items-center gap-3 p-4 ${i !== 0 ? 'border-t border-ink-100' : ''}`}>
              <img src={p.images?.[0]} alt={p.name} className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">{p.name}</p>
                <p className="text-xs text-ink-500">{formatPrice(p.pricePerDay)}/hari · Ukuran {p.sizes.join(', ')}</p>
              </div>
              <Badge tone={p.isActive ? 'success' : 'neutral'}>{p.isActive ? 'Aktif' : 'Nonaktif'}</Badge>
              <div className="flex shrink-0 gap-1">
                <button aria-label="Hapus" onClick={() => removeProduct(p.id)} className="flex h-8 w-8 items-center justify-center rounded-full text-danger hover:bg-danger/10">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
