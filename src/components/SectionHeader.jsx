import { Link } from 'react-router-dom'

export default function SectionHeader({ title, subtitle, viewAllTo }) {
  return (
    <div className="mb-3 flex items-end justify-between sm:mb-4">
      <div>
        <h2 className="text-lg font-bold text-ink-900 sm:text-xl">{title}</h2>
        {subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}
      </div>
      {viewAllTo && (
        <Link to={viewAllTo} className="whitespace-nowrap text-sm font-semibold text-primary-600 hover:text-primary-700">
          Lihat semua
        </Link>
      )}
    </div>
  )
}
