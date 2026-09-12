import EmptyState from '../components/EmptyState.jsx'

const notifications = [
  { id: 1, title: 'Booking Dikonfirmasi', desc: 'Booking Kebaya Maroon Modern untuk 12 Sep telah dikonfirmasi.', time: '2 jam lalu' },
  { id: 2, title: 'Penawaran Baru', desc: 'Rumah Sewa Anindita mengirim penawaran untuk request Gaun Prom Biru Navy.', time: '5 jam lalu' },
  { id: 3, title: 'Pengingat Pengembalian', desc: 'Jangan lupa kembalikan Iron Spider Suit sebelum 7 Sep.', time: '1 hari lalu' }
]

export default function Notifications() {
  return (
    <div className="mx-auto max-w-content px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-extrabold text-ink-900">Notifikasi</h1>
      {notifications.length ? (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="rounded-card border border-ink-100 p-4">
              <p className="text-sm font-semibold text-ink-900">{n.title}</p>
              <p className="mt-0.5 text-sm text-ink-500">{n.desc}</p>
              <p className="mt-1 text-xs text-ink-300">{n.time}</p>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="Belum ada notifikasi" icon="🔔" />
      )}
    </div>
  )
}
