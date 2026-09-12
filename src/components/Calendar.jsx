import { useState } from 'react'

const monthNames = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
const dayNames = ['Min','Sen','Sel','Rab','Kam','Jum','Sab']

export default function Calendar({ selectedRange, onSelectRange }) {
  const today = new Date()
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const isPast = (d) => {
    const cellDate = new Date(year, month, d)
    return cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  }

  const isSelected = (d) => {
    if (!d) return false
    const cellDate = new Date(year, month, d).toDateString()
    return (
      (selectedRange.start && new Date(selectedRange.start).toDateString() === cellDate) ||
      (selectedRange.end && new Date(selectedRange.end).toDateString() === cellDate)
    )
  }

  const isInRange = (d) => {
    if (!d || !selectedRange.start || !selectedRange.end) return false
    const cellDate = new Date(year, month, d)
    return cellDate > new Date(selectedRange.start) && cellDate < new Date(selectedRange.end)
  }

  const handleClick = (d) => {
    if (!d || isPast(d)) return
    const clicked = new Date(year, month, d)
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      onSelectRange({ start: clicked, end: null })
    } else if (clicked < new Date(selectedRange.start)) {
      onSelectRange({ start: clicked, end: null })
    } else {
      onSelectRange({ start: selectedRange.start, end: clicked })
    }
  }

  return (
    <div className="rounded-card border border-ink-100 p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Bulan sebelumnya"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-ink-100/60"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <p className="text-sm font-semibold text-ink-900">{monthNames[month]} {year}</p>
        <button
          type="button"
          aria-label="Bulan berikutnya"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-ink-100/60"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium text-ink-300">
        {dayNames.map((d) => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
        {cells.map((d, i) => (
          <button
            key={i}
            type="button"
            disabled={!d || isPast(d)}
            onClick={() => handleClick(d)}
            className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              !d ? 'invisible' : isPast(d) ? 'text-ink-100 cursor-not-allowed' :
              isSelected(d) ? 'bg-primary-600 text-white font-semibold' :
              isInRange(d) ? 'bg-primary-50 text-primary-700' :
              'text-ink-700 hover:bg-ink-100/60'
            }`}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  )
}
