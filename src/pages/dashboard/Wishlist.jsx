import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { wishlistApi } from '../../api/index.js'
import ProductGrid from '../../components/ProductGrid.jsx'
import EmptyState from '../../components/EmptyState.jsx'

export default function Wishlist() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    wishlistApi.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-ink-300">Memuat wishlist...</p>

  if (!items.length) {
    return (
      <EmptyState
        title="Wishlist kamu masih kosong"
        description="Simpan pakaian favoritmu dengan menekan ikon hati pada produk."
        actionLabel="Jelajahi Pakaian"
        onAction={() => navigate('/cari')}
        icon="🤍"
      />
    )
  }

  return <ProductGrid products={items} cols="grid-cols-2 md:grid-cols-3" />
}
