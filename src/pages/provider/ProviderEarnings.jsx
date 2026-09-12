import { formatPrice } from '../../utils/formatPrice'

const monthly = [
  { month: 'Apr', value: 3200000 },
  { month: 'Mei', value: 4100000 },
  { month: 'Jun', value: 3800000 },
  { month: 'Jul', value: 5200000 },
  { month: 'Agu', value: 6850000 },
  { month: 'Sep', value: 2100000 }
]

export default function ProviderEarnings() {
  const max = Math.max(...monthly.map((m) => m.value))

  return (
    <div className="space-y-6">
      <div className="rounded-card border border-ink-100 p-5">
        <p className="text-sm text-ink-500">Total Pendapatan (6 bulan terakhir)</p>
        <p className="mt-1 text-2xl font-extrabold text-primary-700">
          {formatPrice(monthly.reduce((a, b) => a + b.value, 0))}
        </p>
      </div>

      <div className="rounded-card border border-ink-100 p-5">
        <h3 className="mb-4 text-sm font-bold text-ink-900">Pendapatan per Bulan</h3>
        <div className="flex items-end gap-3" style={{ height: 160 }}>
          {monthly.map((m) => (
            <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-lg bg-primary-500"
                style={{ height: `${(m.value / max) * 120}px` }}
                title={formatPrice(m.value)}
              />
              <span className="text-xs text-ink-500">{m.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
