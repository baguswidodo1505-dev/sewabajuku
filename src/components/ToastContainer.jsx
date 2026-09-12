import { useApp } from '../context/AppContext.jsx'

export default function ToastContainer() {
  const { toasts } = useApp()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-6">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="pointer-events-auto flex max-w-xs items-center gap-2 rounded-pill bg-ink-900 px-4 py-2.5 text-sm text-white shadow-lift"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C0A3ED" strokeWidth="2.5">
            <path d="M5 12l5 5L20 7" />
          </svg>
          {t.message}
        </div>
      ))}
    </div>
  )
}
