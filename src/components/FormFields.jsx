export function Field({ label, children, hint, required }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}{required && <span className="text-danger"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-300">{hint}</span>}
    </label>
  )
}

export function TextInput(props) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-ink-100 bg-surface-card px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-300 focus:border-primary-400 ${props.className || ''}`}
    />
  )
}

export function TextArea(props) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-xl border border-ink-100 bg-surface-card px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-300 focus:border-primary-400 ${props.className || ''}`}
    />
  )
}

export function Select({ children, ...props }) {
  return (
    <select
      {...props}
      className={`w-full rounded-xl border border-ink-100 bg-surface-card px-3.5 py-2.5 text-sm outline-none focus:border-primary-400 ${props.className || ''}`}
    >
      {children}
    </select>
  )
}

export function ChipGroup({ options, value, onChange, multi = false }) {
  const isActive = (opt) => (multi ? value.includes(opt) : value === opt)
  const handleClick = (opt) => {
    if (multi) {
      onChange(value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt])
    } else {
      onChange(value === opt ? '' : opt)
    }
  }
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => handleClick(opt)}
          aria-pressed={isActive(opt)}
          className={`rounded-pill border px-3.5 py-1.5 text-sm font-medium transition-colors ${
            isActive(opt)
              ? 'border-primary-500 bg-primary-50 text-primary-700'
              : 'border-ink-100 text-ink-700 hover:border-primary-200'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
