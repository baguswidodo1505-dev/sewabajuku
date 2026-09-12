import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 hidden border-t border-ink-100 bg-surface-card lg:block">
      <div className="mx-auto max-w-content px-6 py-10">
        <div className="grid grid-cols-4 gap-8">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <img src="/assets/logo/sewabajuku-logo.jpg" alt="SewaBajuku" className="h-8 w-8 rounded-lg object-cover" />
              <span className="text-base font-extrabold text-primary-700">SewaBajuku</span>
            </div>
            <p className="text-sm text-ink-500">Sewa outfit yang kamu cari, tanpa harus membeli.</p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-ink-900">Jelajahi</h4>
            <ul className="space-y-2 text-sm text-ink-500">
              <li><Link to="/cari" className="hover:text-primary-600">Cari Pakaian</Link></li>
              <li><Link to="/request" className="hover:text-primary-600">Request Pakaian</Link></li>
              <li><Link to="/provider/dashboard" className="hover:text-primary-600">Jadi Penyedia</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-ink-900">Bantuan</h4>
            <ul className="space-y-2 text-sm text-ink-500">
              <li><Link to="/bantuan" className="hover:text-primary-600">Pusat Bantuan</Link></li>
              <li><Link to="/bantuan" className="hover:text-primary-600">Kebijakan Sewa</Link></li>
              <li><Link to="/bantuan" className="hover:text-primary-600">Keamanan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-ink-900">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-ink-500">
              <li><Link to="/bantuan" className="hover:text-primary-600">Tentang Kami</Link></li>
              <li><Link to="/bantuan" className="hover:text-primary-600">Karier</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-ink-100 pt-6 text-xs text-ink-300">
          Prototype UI/UX — SewaBajuku. Seluruh data pada halaman ini adalah data mock untuk keperluan demonstrasi.
        </p>
      </div>
    </footer>
  )
}
