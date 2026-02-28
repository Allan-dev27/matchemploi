// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import { auth, initDB } from '../store/db'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initDB()
    const session = auth.getSession()
    if (session?.userId) setUser(session)
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const res = auth.login(email, password)
    if (res.user) setUser(res.user)
    return res
  }

  const register = (data) => {
    const res = auth.register(data)
    if (res.user) setUser(res.user)
    return res
  }

  const logout = () => {
    auth.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
