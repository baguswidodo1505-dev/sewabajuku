import { useEffect } from 'react'

export default function Drawer({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end bg-ink-900/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-surface-card p-5 shadow-lift"
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-pill bg-ink-100" />
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-ink-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100/60"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div>{children}</div>
        {footer && <div className="sticky bottom-0 mt-5 -mx-5 -mb-5 border-t border-ink-100 bg-surface-card px-5 py-4">{footer}</div>}
      </div>
    </div>
  )
}
