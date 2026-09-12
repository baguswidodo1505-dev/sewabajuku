import { useEffect, useMemo, useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import Calendar from '../components/Calendar.jsx'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { formatDate, formatPrice } from '../utils/formatPrice'
import { productApi } from '../api/products.js'
import { bookingApi } from '../api/index.js'
import { useApp } from '../context/AppContext.jsx'

export default function Booking() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { showToast } = useApp()
  const size = location.state?.size

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [range, setRange] = useState({ start: null, end: null })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    productApi.detail(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const duration = useMemo(() => {
    if (!range.start || !range.end) return 0
    const diff = Math.round((new Date(range.end) - new Date(range.start)) / (1000 * 60 * 60 * 24))
    return diff || 1
  }, [range])

  const rentalPrice = product ? product.pricePerDay * (duration || 1) : 0
  const serviceFee = Math.round(rentalPrice * 0.05)
  const total = product ? rentalPrice + product.deposit + serviceFee : 0

  const handleContinue = async () => {
    if (!range.start || !range.end) return
    setSubmitting(true)
    try {
      const booking = await bookingApi.create({
        productId: product.id,
        size,
        rentDate: range.start,
        returnDate: range.end
      })
      navigate(`/booking/${booking.id}/bayar`)
    } catch (err) {
      showToast(err.message || 'Gagal membuat booking')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-content px-4 py-14 text-center text-sm text-ink-300">Memuat...</div>
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-content px-4 py-10">
        <EmptyState title="Produk tidak ditemukan" description={error} actionLabel="Kembali" onAction={() => navigate('/cari')} />
      </div>
    )
  }

  const canContinue = range.start && range.end

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-1 text-xl font-extrabold text-ink-900">Pilih Tanggal Sewa</h1>
      <p className="mb-6 text-sm text-ink-500">{product.name}</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <Calendar selectedRange={range} onSelectRange={setRange} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-ink-100/50 p-3 text-sm">
              <p className="text-ink-300">Tanggal Sewa</p>
              <p className="font-semibold text-ink-900">{range.start ? formatDate(range.start) : '-'}</p>
            </div>
            <div className="rounded-xl bg-ink-100/50 p-3 text-sm">
              <p className="text-ink-300">Tanggal Kembali</p>
              <p className="font-semibold text-ink-900">{range.end ? formatDate(range.end) : '-'}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-card border border-ink-100 p-4">
            <div className="flex gap-3 border-b border-ink-100 pb-4">
              <img src={product.images?.[0]} alt={product.name} className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-semibold text-ink-900">{product.name}</p>
                <p className="text-xs text-ink-500">Ukuran {size || product.sizes?.[0]}</p>
                <p className="text-xs text-ink-500">{duration || 1} hari sewa</p>
              </div>
            </div>
            <div className="space-y-2 py-4 text-sm">
              <div className="flex items-center justify-between text-ink-500"><span>Harga sewa ({duration || 1} hari)</span><span className="font-medium text-ink-900">{formatPrice(rentalPrice)}</span></div>
              <div className="flex items-center justify-between text-ink-500"><span>Deposit (dikembalikan)</span><span className="font-medium text-ink-900">{formatPrice(product.deposit)}</span></div>
              <div className="flex items-center justify-between text-ink-500"><span>Biaya layanan</span><span className="font-medium text-ink-900">{formatPrice(serviceFee)}</span></div>
            </div>
            <div className="flex items-center justify-between border-t border-ink-100 pt-3">
              <p className="text-sm font-semibold text-ink-900">Total Pembayaran</p>
              <p className="text-lg font-extrabold text-primary-700">{formatPrice(total)}</p>
            </div>
          </div>
          <Button full size="lg" className="mt-4" disabled={!canContinue || submitting} onClick={handleContinue}>
            {submitting ? 'Memproses...' : 'Lanjutkan Pembayaran'}
          </Button>
        </div>
      </div>
    </div>
  )
}
