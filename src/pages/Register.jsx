import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Field, TextInput, ChipGroup } from '../components/FormFields.jsx'
import Button from '../components/Button.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'PENYEWA' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate(form.role === 'PENYEDIA' ? '/provider/dashboard' : '/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-10">
      <div className="mb-6 flex flex-col items-center gap-2">
        <img src="/assets/logo/sewabajuku-logo.jpg" alt="SewaBajuku" className="h-12 w-12 rounded-xl object-cover" />
        <h1 className="text-xl font-extrabold text-ink-900">Daftar Akun Baru</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-card border border-ink-100 p-5">
        {error && <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
        <Field label="Daftar sebagai">
          <ChipGroup
            options={['Penyewa', 'Penyedia']}
            value={form.role === 'PENYEWA' ? 'Penyewa' : 'Penyedia'}
            onChange={(v) => setForm({ ...form, role: v === 'Penyedia' ? 'PENYEDIA' : 'PENYEWA' })}
          />
        </Field>
        <Field label="Nama Lengkap" required>
          <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama kamu" />
        </Field>
        <Field label="Email" required>
          <TextInput type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nama@email.com" />
        </Field>
        <Field label="Password" required hint="Minimal 6 karakter">
          <TextInput type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        </Field>
        <Button type="submit" full size="lg" disabled={loading}>{loading ? 'Memproses...' : 'Daftar'}</Button>
        <p className="text-center text-sm text-ink-500">
          Sudah punya akun? <Link to="/login" className="font-semibold text-primary-600">Masuk</Link>
        </p>
      </form>
    </div>
  )
}
