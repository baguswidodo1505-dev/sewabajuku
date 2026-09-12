import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { wishlistApi } from '../api/index.js'
import { useAuth } from './AuthContext.jsx'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [favorites, setFavorites] = useState(new Set())
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, tone = 'default') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 2600)
  }, [])

  useEffect(() => {
    if (!isAuthenticated) {
      setFavorites(new Set())
      return
    }
    wishlistApi.list()
      .then((items) => setFavorites(new Set(items.map((p) => p.id))))
      .catch(() => {})
  }, [isAuthenticated])

  const toggleFavorite = useCallback(async (productId) => {
    if (!isAuthenticated) {
      showToast('Login dulu untuk menyimpan wishlist')
      return
    }
    const isFav = favorites.has(productId)
    try {
      if (isFav) {
        await wishlistApi.remove(productId)
        setFavorites((prev) => {
          const next = new Set(prev)
          next.delete(productId)
          return next
        })
        showToast('Dihapus dari wishlist')
      } else {
        await wishlistApi.add(productId)
        setFavorites((prev) => new Set(prev).add(productId))
        showToast('Ditambahkan ke wishlist')
      }
    } catch (err) {
      showToast(err.message || 'Gagal memperbarui wishlist')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [favorites, isAuthenticated])

  const isFavorite = useCallback((id) => favorites.has(id), [favorites])

  const value = { favorites, toggleFavorite, isFavorite, toasts, showToast }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
