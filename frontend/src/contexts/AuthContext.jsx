import React, { createContext, useContext, useState, useEffect } from 'react'
import ApiService from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in (verify token exists)
    const checkAuth = async () => {
      try {
        const isAuthenticated = localStorage.getItem('isAuthenticated')
        const userRole = localStorage.getItem('userRole')
        const userEmail = localStorage.getItem('userEmail')
        const authToken = localStorage.getItem('authToken')

        // Clear invalid auth data (missing token)
        if (isAuthenticated === 'true' && !authToken) {
          localStorage.removeItem('isAuthenticated')
          localStorage.removeItem('userRole')
          localStorage.removeItem('userEmail')
          localStorage.removeItem('userName')
          setLoading(false)
          return
        }

        if (isAuthenticated === 'true' && authToken) {
          // Set user based on role
          if (userRole === 'customer') {
            setUser({
              id: 3,
              name: localStorage.getItem('userName') || 'Customer User',
              email: userEmail || 'customer@example.com',
              role: 'customer'
            })
          } else if (userRole === 'employee') {
            setUser({ id: 1, name: 'Employee User', email: 'employee@garage.com', role: 'employee' })
          } else {
            setUser({ id: 2, name: 'Admin User', email: 'admin@carrepairgarage.com', role: 'admin' })
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email, password) => {
    try {
      const response = await ApiService.post('/auth/login', { email, password })
      const { token, user } = response.data

      localStorage.setItem('authToken', token)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userRole', user.role)
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userName', user.name)

      setUser(user)
      return response.data
    } catch (error) {
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const response = await ApiService.post('/auth/register', userData)
      const { token, user } = response.data

      localStorage.setItem('authToken', token)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userRole', user.role)
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userName', user.name)

      setUser(user)
      return response.data
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    setUser(null)
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}