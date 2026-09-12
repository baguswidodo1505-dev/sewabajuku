import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { formatPrice } from '../utils/formatPrice'
import RatingStars from './RatingStars.jsx'
import Badge from './Badge.jsx'

function isRecent(dateStr) {
  if (!dateStr) return false
  const days = (Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24)
  return days <= 7
}

export default function ProductCard({ product, badge }) {
  const { isFavorite, toggleFavorite } = useApp()
  const fav = isFavorite(product.id)
  const image = product.images?.[0] || product.image
  const provider = product.provider

  return (
    <div className="group relative flex flex-col rounded-card bg-surface-card shadow-soft hover:shadow-lift transition-shadow overflow-hidden">
      <Link to={`/produk/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-ink-100">
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        {(badge || isRecent(product.createdAt)) && (
          <div className="absolute left-2 top-2">
            <Badge tone={badge?.tone || 'gold'}>{badge?.label || 'Baru'}</Badge>
          </div>
        )}
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(product.id)}
        aria-label={fav ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
        aria-pressed={fav}
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-soft transition-transform active:scale-90"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={fav ? '#D2434F' : 'none'} stroke={fav ? '#D2434F' : '#39303F'} strokeWidth="2">
          <path d="M12 21s-6.7-4.35-9.3-8.13C1.02 10.4 1.5 6.9 4.3 5.2c2.3-1.4 5-0.7 6.7 1.2 1.7-1.9 4.4-2.6 6.7-1.2 2.8 1.7 3.28 5.2 1.6 7.67C18.7 16.65 12 21 12 21z" />
        </svg>
      </button>

      <Link to={`/produk/${product.id}`} className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-ink-900">{product.name}</h3>
        <p className="text-xs text-ink-500">
          {product.model || product.theme} · {(product.sizes || []).slice(0, 2).join('/')}
        </p>
        <p className="text-xs text-ink-500">{product.location}</p>
        <div className="mt-0.5 flex items-center justify-between">
          <RatingStars rating={product.rating || 0} reviewCount={product.reviewCount || 0} />
        </div>
        <div className="mt-1 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-primary-700">{formatPrice(product.pricePerDay)}<span className="text-xs font-normal text-ink-500"> /hari</span></p>
            {provider && <p className="text-[11px] text-ink-300">{provider.name}</p>}
          </div>
        </div>
      </Link>
    </div>
  )
}
