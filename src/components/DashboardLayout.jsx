import { NavLink, Outlet } from 'react-router-dom'

export default function DashboardLayout({ title, menu }) {
  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-4 text-xl font-extrabold text-ink-900">{title}</h1>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <nav className="sticky top-20 space-y-1">
            {menu.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-primary-50 text-primary-700' : 'text-ink-700 hover:bg-ink-100/60'
                  }`
                }
              >
                <span>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Mobile tabs */}
        <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `shrink-0 rounded-pill border px-4 py-2 text-sm font-medium ${
                  isActive ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-ink-100 text-ink-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
