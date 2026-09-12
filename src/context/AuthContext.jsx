import { createContext, useContext, useEffect, useState } from 'react'
import { authApi } from '../api/auth'

const AuthContext = createContext(null)
const TOKEN_KEY = 'sewabajuku_token'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setLoading(false)
      return
    }
    authApi.me()
      .then(setUser)
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const { token, user: loggedInUser } = await authApi.login({ email, password })
    localStorage.setItem(TOKEN_KEY, token)
    setUser(loggedInUser)
    return loggedInUser
  }

  const register = async (data) => {
    const { token, user: newUser } = await authApi.register(data)
    localStorage.setItem(TOKEN_KEY, token)
    setUser(newUser)
    return newUser
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }

  const refreshUser = async () => {
    const fresh = await authApi.me()
    setUser(fresh)
    return fresh
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
