import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { requestApi } from '../api/index.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { formatPrice, formatDate } from '../utils/formatPrice'
import { REQUEST_STATUS_LABEL, REQUEST_STATUS_TONE } from '../constants/status.js'

export default function RequestStatus() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    requestApi.mine().then(setRequests).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-ink-300">Memuat request...</p>

  if (!requests.length) {
    return (
      <div className="mx-auto max-w-content px-4 py-10">
        <EmptyState
          title="Belum ada request"
          description="Buat request pakaian pertama kamu."
          actionLabel="Buat Request"
          icon="📨"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-ink-900">Request Saya</h1>
        <Link to="/request"><Button size="sm">+ Request Baru</Button></Link>
      </div>

      <div className="space-y-4">
        {requests.map((req) => (
          <div key={req.id} className="rounded-card border border-ink-100 p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-ink-900">{req.name}</h3>
                <p className="text-sm text-ink-500">{req.theme} · Ukuran {req.size} · {req.location}</p>
              </div>
              <Badge tone={REQUEST_STATUS_TONE[req.status] || 'neutral'}>{REQUEST_STATUS_LABEL[req.status]}</Badge>
            </div>
            {req.description && <p className="mt-2 text-sm text-ink-500">{req.description}</p>}
            <div className="mt-2 flex gap-4 text-xs text-ink-300">
              <span>Dibutuhkan: {formatDate(req.neededDate)}</span>
              <span>Budget: {formatPrice(req.budget)}/hari</span>
            </div>

            {req.offers?.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-ink-100 pt-4">
                <p className="text-sm font-semibold text-ink-900">Penawaran Masuk ({req.offers.length})</p>
                {req.offers.map((offer) => (
                  <div key={offer.id} className="flex items-center justify-between gap-3 rounded-xl bg-ink-100/40 p-3">
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{offer.provider?.name}</p>
                      {offer.message && <p className="text-xs text-ink-500">{offer.message}</p>}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <p className="text-sm font-bold text-primary-700">{formatPrice(offer.price)}</p>
                      <Button size="sm">Pilih</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
