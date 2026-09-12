import { useState } from 'react'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import { Field, TextInput, TextArea } from '../components/FormFields.jsx'
import { useApp } from '../context/AppContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { authApi } from '../api/auth.js'

export default function Profile() {
  const { showToast } = useApp()
  const { user, refreshUser } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || ''
  })
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await authApi.updateProfile(form)
      await refreshUser()
      showToast('Profil berhasil disimpan')
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan profil')
    } finally {
      setSaving(false)
    }
  }

  if (!user) return null

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-4 text-xl font-extrabold text-ink-900">Profil</h1>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="rounded-card border border-ink-100 p-5 text-center">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-700">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <p className="text-base font-bold text-ink-900">{user.name}</p>
          <div className="mt-1 flex items-center justify-center gap-1 text-sm text-ink-500">
            <svg width="13" height="13" viewBox="0 0 20 20" fill="#C79A3F"><path d="M10 1.5l2.6 5.4 5.9.7-4.3 4.1 1.1 5.9L10 14.7l-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.7L10 1.5z" /></svg>
            {user.rating?.toFixed?.(1) ?? 0} · {user.location || 'Lokasi belum diatur'}
          </div>
          <div className="mt-3 flex justify-center gap-2">
            <Badge tone="primary">{user.role === 'PENYEDIA' ? 'Penyedia' : 'Penyewa'}</Badge>
            {user.verified && <Badge tone="success">Verified</Badge>}
          </div>
          {user.bio && <p className="mt-4 text-sm text-ink-500">{user.bio}</p>}
        </div>

        <div className="space-y-5 rounded-card border border-ink-100 p-5">
          <Field label="Nama Lengkap">
            <TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <TextInput value={user.email} disabled className="bg-ink-100/40" />
          </Field>
          <Field label="Nomor Telepon">
            <TextInput value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+62 812-3456-7890" />
          </Field>
          <Field label="Lokasi">
            <TextInput value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Jakarta Selatan" />
          </Field>
          <Field label="Bio">
            <TextArea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </Field>
          <Button disabled={saving} onClick={handleSave}>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</Button>
        </div>
      </div>
    </div>
  )
}
