import { createContext, useContext, useState, useEffect } from 'react'
import { findUserByEmail, addUser, getUsers, saveUsers } from '../utils/localStorage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('currentUser')
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const found = findUserByEmail(email)
    if (!found) return { success: false, error: 'No account found with this email.' }
    if (found.password !== password) return { success: false, error: 'Incorrect password.' }
    const { password: _, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem('currentUser', JSON.stringify(safeUser))
    return { success: true }
  }

  const signup = (name, email, password) => {
    const existing = findUserByEmail(email)
    if (existing) return { success: false, error: 'An account with this email already exists.' }

    const newUser = {
      id: 'u-' + Date.now(),
      name: name.trim(),
      email: email.toLowerCase(),
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    }
    addUser(newUser)
    const { password: _, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem('currentUser', JSON.stringify(safeUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  const isAdmin = user?.email === 'admin@homemanage.com'

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
