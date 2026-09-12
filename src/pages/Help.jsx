const faqs = [
  { q: 'Bagaimana cara menyewa pakaian?', a: 'Cari pakaian yang kamu inginkan, pilih tanggal sewa, lalu lanjutkan ke pembayaran.' },
  { q: 'Bagaimana jika pakaian yang saya cari tidak ada?', a: 'Gunakan fitur Request Pakaian agar penyedia di sekitarmu bisa menawarkan pakaian yang sesuai.' },
  { q: 'Bagaimana kebijakan deposit?', a: 'Deposit akan dikembalikan penuh selama pakaian dikembalikan sesuai kondisi awal.' },
  { q: 'Bagaimana cara menjadi penyedia?', a: 'Buka menu Jadi Penyedia lalu lengkapi dashboard dan tambahkan produk pertamamu.' }
]

export default function Help() {
  return (
    <div className="mx-auto max-w-content px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-extrabold text-ink-900">Pusat Bantuan</h1>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-card border border-ink-100 p-4">
            <summary className="cursor-pointer text-sm font-semibold text-ink-900">{f.q}</summary>
            <p className="mt-2 text-sm text-ink-500">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
