import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-content flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-5xl">🧵</p>
      <h1 className="mt-4 text-xl font-extrabold text-ink-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-1 text-sm text-ink-500">Halaman yang kamu cari tidak tersedia.</p>
      <Link to="/" className="mt-6"><Button>Kembali ke Beranda</Button></Link>
    </div>
  )
}
