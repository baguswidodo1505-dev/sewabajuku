import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { bookingApi, requestApi } from '../../api/index.js'
import { formatDate } from '../../utils/formatPrice'
import Badge from '../../components/Badge.jsx'
import { BOOKING_STATUS_LABEL, BOOKING_STATUS_TONE } from '../../constants/status.js'

export default function DashboardOverview() {
  const [bookings, setBookings] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([bookingApi.mine(), requestApi.mine()])
      .then(([b, r]) => {
        setBookings(b)
        setRequests(r)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <p className="text-sm text-ink-300">Memuat data dashboard...</p>
  }

  const upcoming = bookings.filter((b) => b.status === 'AKAN_DATANG')
  const active = bookings.filter((b) => b.status === 'SEDANG_DISEWA')
  const pendingRequests = requests.filter((r) => r.status !== 'SELESAI')
  const completed = bookings.filter((b) => b.status === 'SELESAI')

  const stats = [
    { label: 'Booking Akan Datang', value: upcoming.length },
    { label: 'Sedang Disewa', value: active.length },
    { label: 'Request Aktif', value: pendingRequests.length },
    { label: 'Sewa Selesai', value: completed.length }
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-card border border-ink-100 p-4">
            <p className="text-2xl font-extrabold text-primary-700">{s.value}</p>
            <p className="mt-0.5 text-xs text-ink-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-card border border-ink-100 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink-900">Booking Terbaru</h3>
          <Link to="/dashboard/booking" className="text-sm font-semibold text-primary-600">Lihat semua</Link>
        </div>
        {bookings.length === 0 ? (
          <p className="text-sm text-ink-300">Belum ada booking. <Link to="/cari" className="text-primary-600 font-semibold">Mulai jelajahi pakaian</Link>.</p>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 3).map((b) => (
              <div key={b.id} className="flex items-center gap-3">
                <img src={b.product.images?.[0]} alt={b.product.name} className="h-12 w-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink-900">{b.product.name}</p>
                  <p className="text-xs text-ink-500">{formatDate(b.rentDate)} — {formatDate(b.returnDate)}</p>
                </div>
                <Badge tone={BOOKING_STATUS_TONE[b.status]}>{BOOKING_STATUS_LABEL[b.status]}</Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
