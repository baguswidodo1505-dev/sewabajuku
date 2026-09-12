const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

export async function uploadImages(files) {
  const token = localStorage.getItem('sewabajuku_token')
  const formData = new FormData()
  Array.from(files).forEach((file) => formData.append('images', file))

  const res = await fetch(`${BASE_URL}/uploads`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData
  })

  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error || 'Gagal mengupload foto')
  return data.urls
}
