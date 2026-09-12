import { useEffect, useState } from 'react'
import { bookingApi } from '../../api/index.js'
import { formatPrice, formatDate } from '../../utils/formatPrice'
import Badge from '../../components/Badge.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import { BOOKING_STATUS_LABEL, BOOKING_STATUS_TONE } from '../../constants/status.js'

const tabs = ['Semua', ...Object.values(BOOKING_STATUS_LABEL)]

export default function MyBooking() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('Semua')

  useEffect(() => {
    bookingApi.mine().then(setBookings).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-ink-300">Memuat booking...</p>

  const filtered = tab === 'Semua'
    ? bookings
    : bookings.filter((b) => BOOKING_STATUS_LABEL[b.status] === tab)

  return (
    <div>
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-pill border px-3.5 py-1.5 text-sm font-medium ${tab === t ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-ink-100 text-ink-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Belum ada booking" description="Booking dengan status ini belum ada." icon="🧾" />
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => (
            <div key={b.id} className="flex flex-col gap-3 rounded-card border border-ink-100 p-4 sm:flex-row sm:items-center">
              <img src={b.product.images?.[0]} alt={b.product.name} className="h-20 w-20 rounded-xl object-cover sm:h-16 sm:w-16" />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-ink-900">{b.product.name}</p>
                  <Badge tone={BOOKING_STATUS_TONE[b.status]}>{BOOKING_STATUS_LABEL[b.status]}</Badge>
                </div>
                <p className="mt-1 text-xs text-ink-500">{formatDate(b.rentDate)} — {formatDate(b.returnDate)}</p>
                <p className="mt-1 text-sm font-bold text-primary-700">{formatPrice(b.total)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
