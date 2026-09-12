import { NavLink } from 'react-router-dom'

const items = [
  {
    to: '/', label: 'Home', end: true,
    icon: (active) => (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={active ? '#7134C4' : '#655B70'} strokeWidth="2">
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
      </svg>
    )
  },
  {
    to: '/cari', label: 'Explore', end: false,
    icon: (active) => (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={active ? '#7134C4' : '#655B70'} strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
    )
  },
  {
    to: '/request', label: 'Request', end: false,
    icon: (active) => (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={active ? '#7134C4' : '#655B70'} strokeWidth="2">
        <path d="M12 5v14M5 12h14" />
      </svg>
    )
  },
  {
    to: '/chat', label: 'Chat', end: false,
    icon: (active) => (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={active ? '#7134C4' : '#655B70'} strokeWidth="2">
        <path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.6 8.6 0 0 1-3.2-.6L3 21l1.7-4.3A8.4 8.4 0 1 1 21 11.5z" />
      </svg>
    )
  },
  {
    to: '/profil', label: 'Profile', end: false,
    icon: (active) => (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={active ? '#7134C4' : '#655B70'} strokeWidth="2">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M4.5 20c1.5-3.5 5-5 7.5-5s6 1.5 7.5 5" />
      </svg>
    )
  }
]

export default function BottomNavigation() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-surface-card/95 backdrop-blur lg:hidden">
      <div className="flex items-center justify-around px-1 py-1.5">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium"
          >
            {({ isActive }) => (
              <>
                {item.icon(isActive)}
                <span className={isActive ? 'text-primary-700' : 'text-ink-500'}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
