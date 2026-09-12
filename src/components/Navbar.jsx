import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import SearchBar from './SearchBar.jsx'

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/cari', label: 'Cari Pakaian' },
  { to: '/request', label: 'Request Pakaian' },
  { to: '/provider/dashboard', label: 'Jadi Penyedia' },
  { to: '/bantuan', label: 'Bantuan' }
]

function IconButton({ to, label, children, badge }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-100/60"
    >
      {children}
      {badge ? (
        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
          {badge}
        </span>
      ) : null}
    </Link>
  )
}

function UserMenu({ user, logout }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="ml-1 flex items-center gap-2">
        <Link to="/login" className="rounded-pill px-3.5 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-100/60">Masuk</Link>
        <Link to="/register" className="rounded-pill bg-primary-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-primary-700">Daftar</Link>
      </div>
    )
  }

  return (
    <div className="relative ml-1">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700"
      >
        {user.name.charAt(0).toUpperCase()}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 z-20 w-48 rounded-card border border-ink-100 bg-surface-card p-1.5 shadow-lift">
            <p className="truncate px-3 py-2 text-xs text-ink-300">{user.email}</p>
            <Link to="/profil" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-100/60">Profil</Link>
            {user.role === 'PENYEDIA' ? (
              <Link to="/provider/dashboard" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-100/60">Dashboard Penyedia</Link>
            ) : (
              <Link to="/dashboard" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-100/60">Dashboard Saya</Link>
            )}
            <button
              onClick={() => { logout(); setOpen(false); navigate('/') }}
              className="block w-full rounded-xl px-3 py-2 text-left text-sm text-danger hover:bg-danger/10"
            >
              Keluar
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default function Navbar() {
  const { favorites } = useApp()
  const { user, logout, isAuthenticated } = useAuth()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-surface/95 backdrop-blur">
      {/* Desktop */}
      <div className="mx-auto hidden max-w-content items-center gap-6 px-6 py-3 lg:flex">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src="/assets/logo/sewabajuku-logo.jpg" alt="SewaBajuku" className="h-10 w-10 rounded-xl object-cover" />
          <span className="text-lg font-extrabold tracking-tight text-primary-700">SewaBajuku</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-pill px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-ink-700 hover:bg-ink-100/60'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex-1">
          <SearchBar compact />
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {isAuthenticated && (
            <>
              <IconButton to="/wishlist" label="Wishlist" badge={favorites.size || undefined}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 21s-6.7-4.35-9.3-8.13C1.02 10.4 1.5 6.9 4.3 5.2c2.3-1.4 5-0.7 6.7 1.2 1.7-1.9 4.4-2.6 6.7-1.2 2.8 1.7 3.28 5.2 1.6 7.67C18.7 16.65 12 21 12 21z" />
                </svg>
              </IconButton>
              <IconButton to="/notifikasi" label="Notifikasi">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.7 21a2 2 0 0 1-3.4 0" />
                </svg>
              </IconButton>
              <IconButton to="/chat" label="Chat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.6 8.6 0 0 1-3.2-.6L3 21l1.7-4.3A8.4 8.4 0 1 1 21 11.5z" />
                </svg>
              </IconButton>
            </>
          )}
          <UserMenu user={user} logout={logout} />
        </div>
      </div>

      {/* Mobile */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 lg:hidden">
        <Link to="/" className="flex items-center gap-2">
          <img src="/assets/logo/sewabajuku-logo.jpg" alt="SewaBajuku" className="h-8 w-8 rounded-lg object-cover" />
          <span className="text-base font-extrabold tracking-tight text-primary-700">SewaBajuku</span>
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Cari"
            onClick={() => setMobileSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-700 hover:bg-ink-100/60"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>
          {isAuthenticated && (
            <IconButton to="/notifikasi" label="Notifikasi">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.7 21a2 2 0 0 1-3.4 0" />
              </svg>
            </IconButton>
          )}
          {isAuthenticated ? (
            <Link to="/profil" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              {user.name.charAt(0).toUpperCase()}
            </Link>
          ) : (
            <Link to="/login" className="rounded-pill bg-primary-600 px-3 py-1.5 text-sm font-semibold text-white">Masuk</Link>
          )}
        </div>
      </div>
      {mobileSearchOpen && (
        <div className="px-4 pb-3 lg:hidden">
          <SearchBar compact />
        </div>
      )}
    </header>
  )
}
