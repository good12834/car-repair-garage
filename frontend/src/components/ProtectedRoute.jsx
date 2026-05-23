import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from './ui/LoadingSpinner'
import authService from '../services/authService'

const ProtectedRoute = ({ children, allowedRoles = [], requiredPermissions = [] }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  // If no user is logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // If specific roles are required and user doesn't have the right role
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on user role
    const redirectPath = user.role === 'customer' ? '/dashboard' :
                        user.role === 'employee' ? '/staff/dashboard' : '/admin/dashboard'
    return <Navigate to={redirectPath} replace />
  }

  // Check specific permissions if required
  if (requiredPermissions.length > 0) {
    const hasPermission = requiredPermissions.some(permission => {
      const [resource, action] = permission.split(':')
      return authService.canAccess(resource, action)
    })

    if (!hasPermission) {
      // Redirect to appropriate dashboard
      const redirectPath = user.role === 'customer' ? '/dashboard' :
                          user.role === 'employee' ? '/staff/dashboard' : '/admin/dashboard'
      return <Navigate to={redirectPath} replace />
    }
  }

  return children
}

export default ProtectedRoute