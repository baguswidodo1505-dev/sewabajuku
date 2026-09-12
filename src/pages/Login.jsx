import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Field, TextInput } from '../components/FormFields.jsx'
import Button from '../components/Button.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate(from, { replace: true })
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
        <h1 className="text-xl font-extrabold text-ink-900">Masuk ke SewaBajuku</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-card border border-ink-100 p-5">
        {error && <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
        <Field label="Email" required>
          <TextInput type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nama@email.com" />
        </Field>
        <Field label="Password" required>
          <TextInput type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        </Field>
        <Button type="submit" full size="lg" disabled={loading}>{loading ? 'Memproses...' : 'Masuk'}</Button>
        <p className="text-center text-sm text-ink-500">
          Belum punya akun? <Link to="/register" className="font-semibold text-primary-600">Daftar</Link>
        </p>
      </form>

      <div className="mt-4 rounded-card bg-ink-100/40 p-4 text-xs text-ink-500">
        <p className="mb-1 font-semibold text-ink-700">Akun demo (setelah database di-seed):</p>
        <p>Penyewa: penyewa@sewabajuku.test / password123</p>
        <p>Penyedia: anindita@sewabajuku.test / password123</p>
      </div>
    </div>
  )
}
