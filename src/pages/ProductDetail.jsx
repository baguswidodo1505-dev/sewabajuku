import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { formatPrice } from '../utils/formatPrice'
import RatingStars from '../components/RatingStars.jsx'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import { useApp } from '../context/AppContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { productApi } from '../api/products.js'
import { chatApi } from '../api/index.js'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite, showToast } = useApp()
  const { isAuthenticated } = useAuth()

  const [state, setState] = useState({ loading: true, error: '', product: null })
  const [selectedSize, setSelectedSize] = useState(null)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    let active = true
    setState({ loading: true, error: '', product: null })
    productApi.detail(id)
      .then((product) => {
        if (!active) return
        setState({ loading: false, error: '', product })
        setSelectedSize(product.sizes?.[0])
      })
      .catch((err) => active && setState({ loading: false, error: err.message, product: null }))
    return () => { active = false }
  }, [id])

  const handleChat = async () => {
    if (!isAuthenticated) {
      showToast('Login dulu untuk chat dengan penyedia')
      navigate('/login', { state: { from: { pathname: `/produk/${id}` } } })
      return
    }
    try {
      const conversation = await chatApi.startConversation(state.product.providerId, state.product.id)
      navigate('/chat', { state: { openConversationId: conversation.id } })
    } catch (err) {
      showToast(err.message || 'Gagal membuka chat')
    }
  }

  const handleRent = () => {
    if (!isAuthenticated) {
      showToast('Login dulu untuk menyewa')
      navigate('/login', { state: { from: { pathname: `/produk/${id}/booking` } } })
      return
    }
    navigate(`/produk/${id}/booking`, { state: { size: selectedSize } })
  }

  if (state.loading) {
    return <div className="mx-auto max-w-content px-4 py-14 text-center text-sm text-ink-300">Memuat produk...</div>
  }

  if (state.error || !state.product) {
    return (
      <div className="mx-auto max-w-content px-4 py-10">
        <EmptyState
          title="Produk tidak ditemukan"
          description={state.error || 'Produk ini mungkin sudah dihapus atau tidak tersedia.'}
          actionLabel="Kembali ke Beranda"
          onAction={() => navigate('/')}
        />
      </div>
    )
  }

  const product = state.product
  const images = product.images?.length ? product.images : ['/assets/logo/sewabajuku-logo.jpg']
  const provider = product.provider
  const fav = isFavorite(product.id)

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-card bg-ink-100">
            <img src={images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={fav}
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill={fav ? '#D2434F' : 'none'} stroke={fav ? '#D2434F' : '#39303F'} strokeWidth="2">
                <path d="M12 21s-6.7-4.35-9.3-8.13C1.02 10.4 1.5 6.9 4.3 5.2c2.3-1.4 5-0.7 6.7 1.2 1.7-1.9 4.4-2.6 6.7-1.2 2.8 1.7 3.28 5.2 1.6 7.67C18.7 16.65 12 21 12 21z" />
              </svg>
            </button>
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {images.map((g, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`h-16 w-16 overflow-hidden rounded-xl border-2 ${i === activeImage ? 'border-primary-500' : 'border-transparent'}`}>
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {product.theme && <Badge tone="primary">{product.theme}</Badge>}
            {product.character && <Badge tone="neutral">{product.character}</Badge>}
          </div>
          <h1 className="text-xl font-extrabold text-ink-900 sm:text-2xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <RatingStars rating={product.rating || 0} reviewCount={product.reviewCount || 0} size="lg" />
            <span className="text-sm text-ink-300">·</span>
            <span className="text-sm text-ink-500">{product.location}</span>
          </div>

          <div className="mt-4 flex items-end gap-3">
            <p className="text-2xl font-extrabold text-primary-700">{formatPrice(product.pricePerDay)}<span className="text-sm font-normal text-ink-500"> /hari</span></p>
            {product.packagePrice && <p className="text-sm text-ink-300">Paket: {formatPrice(product.packagePrice)}</p>}
          </div>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-ink-900">Pilih Ukuran</p>
            <div className="flex flex-wrap gap-2">
              {(product.sizes || []).map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  aria-pressed={selectedSize === s}
                  className={`rounded-pill border px-4 py-1.5 text-sm font-medium ${selectedSize === s ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-ink-100 text-ink-700 hover:border-primary-200'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {product.description && (
            <div className="mt-5 rounded-card border border-ink-100 p-4">
              <p className="text-sm font-semibold text-ink-900">Deskripsi</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{product.description}</p>
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-ink-100/50 p-3">
              <p className="text-ink-300">Kondisi</p>
              <p className="font-semibold text-ink-900">{product.condition}</p>
            </div>
            <div className="rounded-xl bg-ink-100/50 p-3">
              <p className="text-ink-300">Deposit</p>
              <p className="font-semibold text-ink-900">{formatPrice(product.deposit)}</p>
            </div>
          </div>

          {provider && (
            <div className="mt-5 flex items-center gap-3 rounded-card border border-ink-100 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-base font-bold text-primary-700">
                {provider.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                  {provider.name}
                  {provider.verified && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#7134C4"><path d="M12 2l2.5 2.3 3.3-.6 1 3.2 3 1.5-1 3.2 1 3.2-3 1.5-1 3.2-3.3-.6L12 22l-2.5-2.3-3.3.6-1-3.2-3-1.5 1-3.2-1-3.2 3-1.5 1-3.2 3.3.6L12 2z" /></svg>
                  )}
                </p>
                <p className="text-xs text-ink-500">{provider.location} · ★ {provider.rating?.toFixed?.(1) ?? provider.rating}</p>
              </div>
            </div>
          )}

          {product.terms && (
            <div className="mt-6 rounded-card bg-ink-100/40 p-4 text-xs text-ink-500 leading-relaxed">
              <p className="mb-1 font-semibold text-ink-700">Ketentuan Sewa</p>
              <p>{product.terms}</p>
              <p className="mt-2">Denda keterlambatan berlaku 10% dari harga sewa per hari. Kerusakan di luar pemakaian wajar akan dikenakan biaya sesuai penilaian penyedia.</p>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <Button variant="outline" size="lg" full onClick={handleChat}>Chat Penyedia</Button>
            <Button size="lg" full onClick={handleRent}>Sewa Sekarang</Button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-ink-900">Ulasan Penyewa ({product.reviews?.length || 0})</h2>
        {product.reviews?.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {product.reviews.map((r) => (
              <div key={r.id} className="rounded-card border border-ink-100 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink-900">{r.user?.name || 'Pengguna'}</p>
                  <RatingStars rating={r.rating} />
                </div>
                {r.text && <p className="mt-2 text-sm text-ink-500">{r.text}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-300">Belum ada ulasan untuk produk ini.</p>
        )}
      </div>
    </div>
  )
}
