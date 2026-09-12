import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { bookingApi, paymentApi } from '../api/index.js'
import { useApp } from '../context/AppContext.jsx'
import { formatPrice, formatDate } from '../utils/formatPrice'
import { loadMidtransSnap } from '../utils/loadMidtransSnap.js'

export default function Payment() {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const { showToast } = useApp()

  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [paying, setPaying] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    bookingApi.detail(bookingId)
      .then(setBooking)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [bookingId])

  const handlePay = async () => {
    setPaying(true)
    try {
      const { token, clientKey } = await paymentApi.create(bookingId)
      const isProduction = import.meta.env.VITE_MIDTRANS_IS_PRODUCTION === 'true'
      const snap = await loadMidtransSnap(clientKey, isProduction)

      snap.pay(token, {
        onSuccess: async (result) => {
          await paymentApi.confirmClient(bookingId, result.transaction_status).catch(() => {})
          setDone(true)
          showToast('Pembayaran berhasil')
        },
        onPending: async (result) => {
          await paymentApi.confirmClient(bookingId, result.transaction_status).catch(() => {})
          setDone(true)
          showToast('Pembayaran tertunda, menunggu konfirmasi')
        },
        onError: () => {
          showToast('Pembayaran gagal, silakan coba lagi')
          setPaying(false)
        },
        onClose: () => {
          setPaying(false)
        }
      })
    } catch (err) {
      showToast(err.message || 'Gagal memulai pembayaran')
      setPaying(false)
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-content px-4 py-14 text-center text-sm text-ink-300">Memuat...</div>
  }

  if (error || !booking) {
    return (
      <div className="mx-auto max-w-content px-4 py-10">
        <EmptyState title="Booking tidak ditemukan" description={error} actionLabel="Kembali" onAction={() => navigate('/cari')} />
      </div>
    )
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-3xl">✅</div>
        <h1 className="text-lg font-bold text-ink-900">Booking Berhasil Diproses</h1>
        <p className="mt-1 text-sm text-ink-500">Status booking akan diperbarui otomatis begitu pembayaran dikonfirmasi oleh Midtrans.</p>
        <div className="mt-6 flex flex-col gap-2">
          <Button onClick={() => navigate('/dashboard/booking')}>Lihat Booking Saya</Button>
          <Button variant="outline" onClick={() => navigate('/')}>Kembali ke Beranda</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-1 text-xl font-extrabold text-ink-900">Checkout</h1>
      <p className="mb-6 text-sm text-ink-500">Selesaikan pembayaran untuk konfirmasi booking.</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="flex items-start gap-2 rounded-card bg-primary-50 p-4 text-sm text-primary-700">
            <Badge tone="primary">Info</Badge>
            <p>Dana pembayaran akan ditahan sementara hingga transaksi selesai. Kamu akan diarahkan ke halaman pembayaran resmi Midtrans (Snap) — mendukung transfer bank, e-wallet, dan virtual account.</p>
          </div>
        </div>

        <div>
          <div className="rounded-card border border-ink-100 p-4">
            <div className="flex gap-3 border-b border-ink-100 pb-4">
              <img src={booking.product.images?.[0]} alt={booking.product.name} className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-semibold text-ink-900">{booking.product.name}</p>
                <p className="text-xs text-ink-500">{formatDate(booking.rentDate)} — {formatDate(booking.returnDate)}</p>
              </div>
            </div>
            <div className="space-y-2 py-4 text-sm">
              <div className="flex items-center justify-between text-ink-500"><span>Harga sewa</span><span className="font-medium text-ink-900">{formatPrice(booking.rentalPrice)}</span></div>
              <div className="flex items-center justify-between text-ink-500"><span>Deposit</span><span className="font-medium text-ink-900">{formatPrice(booking.deposit)}</span></div>
              <div className="flex items-center justify-between text-ink-500"><span>Biaya layanan</span><span className="font-medium text-ink-900">{formatPrice(booking.serviceFee)}</span></div>
            </div>
            <div className="flex items-center justify-between border-t border-ink-100 pt-3">
              <p className="text-sm font-semibold text-ink-900">Total Pembayaran</p>
              <p className="text-lg font-extrabold text-primary-700">{formatPrice(booking.total)}</p>
            </div>
          </div>
          <Button full size="lg" className="mt-4" disabled={paying} onClick={handlePay}>
            {paying ? 'Membuka Midtrans...' : 'Bayar Sekarang'}
          </Button>
        </div>
      </div>
    </div>
  )
}
