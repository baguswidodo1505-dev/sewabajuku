import { useNavigate } from 'react-router-dom'

export default function CategoryRail({ categories, activeId, onSelect }) {
  const navigate = useNavigate()

  const handleClick = (id) => {
    if (onSelect) {
      onSelect(id)
    } else {
      navigate(`/cari?kategori=${id}`)
    }
  }

  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:px-0 lg:grid-cols-10">
      {categories.map((cat) => {
        const active = activeId === cat.id
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleClick(cat.id)}
            className={`flex shrink-0 flex-col items-center gap-1.5 rounded-card border px-4 py-3 text-center transition-colors sm:shrink ${
              active
                ? 'border-primary-500 bg-primary-50'
                : 'border-ink-100 bg-surface-card hover:border-primary-200'
            }`}
          >
            <span className="text-2xl leading-none">{cat.icon}</span>
            <span className="whitespace-nowrap text-xs font-medium text-ink-700">{cat.name}</span>
          </button>
        )
      })}
    </div>
  )
}
