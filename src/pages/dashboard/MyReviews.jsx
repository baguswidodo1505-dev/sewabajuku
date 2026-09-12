import { useEffect, useState } from 'react'
import { bookingApi, reviewApi } from '../../api/index.js'
import Button from '../../components/Button.jsx'
import { TextArea } from '../../components/FormFields.jsx'
import { useApp } from '../../context/AppContext.jsx'
import EmptyState from '../../components/EmptyState.jsx'

export default function MyReviews() {
  const { showToast } = useApp()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [ratings, setRatings] = useState({})
  const [texts, setTexts] = useState({})
  const [submittingId, setSubmittingId] = useState(null)

  useEffect(() => {
    bookingApi.mine().then(setBookings).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-ink-300">Memuat...</p>

  const completed = bookings.filter((b) => b.status === 'SELESAI')

  if (!completed.length) {
    return <EmptyState title="Belum ada sewa selesai" description="Ulasan bisa ditulis setelah sewa selesai." icon="⭐" />
  }

  const submit = async (bookingId) => {
    const rating = ratings[bookingId]
    if (!rating) return
    setSubmittingId(bookingId)
    try {
      await reviewApi.create({ bookingId, rating, text: texts[bookingId] })
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, review: { rating } } : b)))
      showToast('Ulasan berhasil dikirim')
    } catch (err) {
      showToast(err.message || 'Gagal mengirim ulasan')
    } finally {
      setSubmittingId(null)
    }
  }

  return (
    <div className="space-y-4">
      {completed.map((b) => {
        const rating = ratings[b.id] || 0
        const done = !!b.review

        return (
          <div key={b.id} className="rounded-card border border-ink-100 p-4">
            <div className="flex items-center gap-3">
              <img src={b.product.images?.[0]} alt={b.product.name} className="h-14 w-14 rounded-xl object-cover" />
              <p className="text-sm font-semibold text-ink-900">{b.product.name}</p>
            </div>

            {done ? (
              <p className="mt-3 text-sm text-success">Terima kasih, ulasan kamu sudah terkirim.</p>
            ) : (
              <div className="mt-3 space-y-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatings((prev) => ({ ...prev, [b.id]: star }))}
                      aria-label={`${star} bintang`}
                    >
                      <svg width="24" height="24" viewBox="0 0 20 20" fill={star <= rating ? '#C79A3F' : '#E7E1EE'}>
                        <path d="M10 1.5l2.6 5.4 5.9.7-4.3 4.1 1.1 5.9L10 14.7l-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.7L10 1.5z" />
                      </svg>
                    </button>
                  ))}
                </div>
                <TextArea
                  rows={2}
                  placeholder="Ceritakan pengalaman sewamu..."
                  value={texts[b.id] || ''}
                  onChange={(e) => setTexts((prev) => ({ ...prev, [b.id]: e.target.value }))}
                />
                <Button size="sm" disabled={!rating || submittingId === b.id} onClick={() => submit(b.id)}>
                  {submittingId === b.id ? 'Mengirim...' : 'Submit Ulasan'}
                </Button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
