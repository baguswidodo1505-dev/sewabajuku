import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Field, TextInput, TextArea, Select } from '../components/FormFields.jsx'
import Button from '../components/Button.jsx'
import { useApp } from '../context/AppContext.jsx'
import { requestApi } from '../api/index.js'

const steps = ['Request dibuat', 'Mencari penyedia', 'Penawaran masuk', 'Pilih penyedia']

export default function RequestPakaian() {
  const navigate = useNavigate()
  const { showToast } = useApp()
  const [form, setForm] = useState({
    name: '', model: '', character: '', theme: '', size: '', color: '',
    location: '', neededDate: '', budget: '', description: ''
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Nama pakaian wajib diisi'
    if (!form.size) errs.size = 'Pilih ukuran'
    if (!form.location.trim()) errs.location = 'Lokasi wajib diisi'
    if (!form.neededDate) errs.neededDate = 'Tanggal dibutuhkan wajib diisi'
    if (!form.budget) errs.budget = 'Budget wajib diisi'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    if (!validate()) return
    setSubmitting(true)
    try {
      await requestApi.create(form)
      setSubmitted(true)
      showToast('Request berhasil dikirim')
    } catch (err) {
      setApiError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-14 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-3xl">📨</div>
        <h1 className="text-lg font-bold text-ink-900">Request Berhasil Dikirim</h1>
        <p className="mt-1 text-sm text-ink-500">Kami akan meneruskan request ini ke penyedia yang relevan di sekitarmu.</p>
        <div className="mt-6 flex flex-col gap-2">
          <Button onClick={() => navigate('/dashboard/request')}>Lihat Status Request</Button>
          <Button variant="outline" onClick={() => navigate('/')}>Kembali ke Beranda</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="text-xl font-extrabold text-ink-900">Cari Pakaian yang Belum Ada?</h1>
      <p className="mt-1 text-sm text-ink-500">Buat request dan biarkan penyedia di sekitarmu menawarkan pakaian yang sesuai kebutuhanmu.</p>

      <div className="my-6 flex items-center gap-1 overflow-x-auto">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? 'bg-primary-600 text-white' : 'bg-ink-100 text-ink-500'}`}>
                {i + 1}
              </div>
              <span className="w-20 text-center text-[11px] text-ink-500">{s}</span>
            </div>
            {i < steps.length - 1 && <div className="mx-1 h-0.5 w-8 shrink-0 bg-ink-100 sm:w-16" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 rounded-card border border-ink-100 p-5 sm:grid-cols-2">
        {apiError && <p className="sm:col-span-2 rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{apiError}</p>}
        <Field label="Nama Pakaian" required>
          <TextInput value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Contoh: Gaun Prom Biru Navy" />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
        </Field>
        <Field label="Model">
          <TextInput value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="Contoh: A-Line, Slimfit" />
        </Field>
        <Field label="Karakter (opsional)">
          <TextInput value={form.character} onChange={(e) => update('character', e.target.value)} placeholder="Contoh: Sailor Moon" />
        </Field>
        <Field label="Tema">
          <TextInput value={form.theme} onChange={(e) => update('theme', e.target.value)} placeholder="Contoh: Prom Night" />
        </Field>
        <Field label="Ukuran" required>
          <Select value={form.size} onChange={(e) => update('size', e.target.value)}>
            <option value="">Pilih ukuran</option>
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
          {errors.size && <p className="mt-1 text-xs text-danger">{errors.size}</p>}
        </Field>
        <Field label="Warna">
          <TextInput value={form.color} onChange={(e) => update('color', e.target.value)} placeholder="Contoh: Navy" />
        </Field>
        <Field label="Lokasi" required>
          <TextInput value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Contoh: Jakarta Selatan" />
          {errors.location && <p className="mt-1 text-xs text-danger">{errors.location}</p>}
        </Field>
        <Field label="Tanggal Dibutuhkan" required>
          <TextInput type="date" value={form.neededDate} onChange={(e) => update('neededDate', e.target.value)} />
          {errors.neededDate && <p className="mt-1 text-xs text-danger">{errors.neededDate}</p>}
        </Field>
        <Field label="Budget per Hari (Rp)" required>
          <TextInput type="number" value={form.budget} onChange={(e) => update('budget', e.target.value)} placeholder="200000" />
          {errors.budget && <p className="mt-1 text-xs text-danger">{errors.budget}</p>}
        </Field>
        <Field label="Upload Reference Image">
          <TextInput type="file" accept="image/*" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Deskripsi">
            <TextArea rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Jelaskan detail pakaian yang kamu cari..." />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" size="lg" full disabled={submitting}>{submitting ? 'Mengirim...' : 'Kirim Request'}</Button>
        </div>
      </form>
    </div>
  )
}
