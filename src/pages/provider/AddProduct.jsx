import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Field, TextInput, TextArea, Select, ChipGroup } from '../../components/FormFields.jsx'
import Button from '../../components/Button.jsx'
import { categories } from '../../data/mockData'
import { useApp } from '../../context/AppContext.jsx'
import { productApi } from '../../api/products.js'
import { uploadImages } from '../../api/upload.js'

export default function AddProduct() {
  const navigate = useNavigate()
  const { showToast } = useApp()
  const [sizes, setSizes] = useState([])
  const [files, setFiles] = useState([])
  const [form, setForm] = useState({
    name: '', category: '', model: '', character: '', theme: '', color: '',
    condition: 'Excellent', location: '', pricePerDay: '', packagePrice: '',
    deposit: '', description: '', terms: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.category || !form.location || !form.pricePerDay || !form.deposit) {
      setError('Lengkapi field yang wajib diisi (bertanda *)')
      return
    }

    setSubmitting(true)
    try {
      let images = []
      if (files.length) {
        images = await uploadImages(files)
      }

      await productApi.create({
        ...form,
        sizes,
        images,
        pricePerDay: Number(form.pricePerDay),
        packagePrice: form.packagePrice ? Number(form.packagePrice) : undefined,
        deposit: Number(form.deposit)
      })

      showToast('Produk berhasil ditambahkan')
      navigate('/provider/products')
    } catch (err) {
      setError(err.message || 'Gagal menambahkan produk')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h3 className="mb-4 text-sm font-bold text-ink-900">Tambah Pakaian Baru</h3>
      <form onSubmit={handleSubmit} className="grid gap-5 rounded-card border border-ink-100 p-5 sm:grid-cols-2">
        {error && <p className="sm:col-span-2 rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}

        <div className="sm:col-span-2">
          <Field label="Foto Produk" hint="Maksimal 6 foto, masing-masing 5MB">
            <TextInput type="file" accept="image/*" multiple onChange={(e) => setFiles(e.target.files)} />
          </Field>
        </div>
        <Field label="Nama Pakaian" required>
          <TextInput value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Contoh: Dress Burgundy Elegant" />
        </Field>
        <Field label="Kategori" required>
          <Select value={form.category} onChange={(e) => update('category', e.target.value)}>
            <option value="" disabled>Pilih kategori</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
        </Field>
        <Field label="Model"><TextInput value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="Contoh: A-Line" /></Field>
        <Field label="Karakter (opsional)"><TextInput value={form.character} onChange={(e) => update('character', e.target.value)} placeholder="Contoh: Nezuko" /></Field>
        <Field label="Tema"><TextInput value={form.theme} onChange={(e) => update('theme', e.target.value)} placeholder="Contoh: Party" /></Field>
        <Field label="Warna"><TextInput value={form.color} onChange={(e) => update('color', e.target.value)} placeholder="Contoh: Burgundy" /></Field>
        <div className="sm:col-span-2">
          <Field label="Ukuran Tersedia">
            <ChipGroup options={['XS', 'S', 'M', 'L', 'XL', 'XXL']} value={sizes} onChange={setSizes} multi />
          </Field>
        </div>
        <Field label="Kondisi">
          <Select value={form.condition} onChange={(e) => update('condition', e.target.value)}>
            <option>Excellent</option>
            <option>Good</option>
            <option>Fair</option>
          </Select>
        </Field>
        <Field label="Lokasi" required><TextInput value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Contoh: Jakarta Selatan" /></Field>
        <Field label="Harga per Hari (Rp)" required><TextInput type="number" value={form.pricePerDay} onChange={(e) => update('pricePerDay', e.target.value)} placeholder="85000" /></Field>
        <Field label="Harga Paket (Rp)"><TextInput type="number" value={form.packagePrice} onChange={(e) => update('packagePrice', e.target.value)} placeholder="200000" /></Field>
        <Field label="Deposit (Rp)" required><TextInput type="number" value={form.deposit} onChange={(e) => update('deposit', e.target.value)} placeholder="150000" /></Field>
        <div className="sm:col-span-2">
          <Field label="Deskripsi"><TextArea rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Deskripsikan pakaian secara detail..." /></Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Ketentuan Sewa"><TextArea rows={3} value={form.terms} onChange={(e) => update('terms', e.target.value)} placeholder="Contoh: dry clean ditanggung penyewa..." /></Field>
        </div>
        <div className="flex gap-3 sm:col-span-2">
          <Button type="button" variant="outline" full onClick={() => navigate('/provider/products')}>Batal</Button>
          <Button type="submit" full disabled={submitting}>{submitting ? 'Menyimpan...' : 'Simpan Produk'}</Button>
        </div>
      </form>
    </div>
  )
}
