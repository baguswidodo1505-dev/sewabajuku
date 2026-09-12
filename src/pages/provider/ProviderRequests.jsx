import { useEffect, useState } from 'react'
import { requestApi } from '../../api/index.js'
import { formatPrice, formatDate } from '../../utils/formatPrice'
import Button from '../../components/Button.jsx'
import Badge from '../../components/Badge.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import Modal from '../../components/Modal.jsx'
import { Field, TextInput, TextArea } from '../../components/FormFields.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function ProviderRequests() {
  const { showToast } = useApp()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [offerTarget, setOfferTarget] = useState(null)
  const [offerForm, setOfferForm] = useState({ price: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    requestApi.incoming().then(setRequests).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-ink-300">Memuat request...</p>

  if (!requests.length) {
    return <EmptyState title="Belum ada request masuk" description="Request dari penyewa akan muncul di sini." icon="📥" />
  }

  const submitOffer = async () => {
    if (!offerForm.price) return
    setSubmitting(true)
    try {
      await requestApi.makeOffer(offerTarget.id, { price: Number(offerForm.price), message: offerForm.message })
      showToast('Penawaran terkirim')
      setRequests((prev) => prev.map((r) => (r.id === offerTarget.id ? { ...r, status: 'PENAWARAN_MASUK' } : r)))
      setOfferTarget(null)
      setOfferForm({ price: '', message: '' })
    } catch (err) {
      showToast(err.message || 'Gagal mengirim penawaran')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      {requests.map((req) => (
        <div key={req.id} className="rounded-card border border-ink-100 p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-ink-900">{req.name}</h3>
              <p className="text-sm text-ink-500">{req.theme} · Ukuran {req.size} · {req.location}</p>
              <p className="text-xs text-ink-300">Dari: {req.user?.name}</p>
            </div>
            <Badge tone="warning">Butuh: {formatDate(req.neededDate)}</Badge>
          </div>
          {req.description && <p className="mt-2 text-sm text-ink-500">{req.description}</p>}
          <p className="mt-1 text-sm font-semibold text-ink-900">Budget: {formatPrice(req.budget)}/hari</p>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setOfferTarget(req)}>Tawarkan Produk</Button>
          </div>
        </div>
      ))}

      <Modal
        open={!!offerTarget}
        onClose={() => setOfferTarget(null)}
        title={`Tawarkan untuk "${offerTarget?.name || ''}"`}
        footer={
          <Button full disabled={submitting} onClick={submitOffer}>
            {submitting ? 'Mengirim...' : 'Kirim Penawaran'}
          </Button>
        }
      >
        <div className="space-y-4">
          <Field label="Harga per Hari (Rp)" required>
            <TextInput type="number" value={offerForm.price} onChange={(e) => setOfferForm((p) => ({ ...p, price: e.target.value }))} placeholder="180000" />
          </Field>
          <Field label="Pesan untuk Penyewa">
            <TextArea rows={3} value={offerForm.message} onChange={(e) => setOfferForm((p) => ({ ...p, message: e.target.value }))} placeholder="Contoh: Ada model serupa, siap kirim foto detail." />
          </Field>
        </div>
      </Modal>
    </div>
  )
}
