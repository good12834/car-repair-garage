import api from '../hooks/useApi'

// Authentication service with RBAC support
class AuthService {
  // Login with role-based authentication
  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials)
      const { token, user } = response.data

      // Store authentication data
      localStorage.setItem('authToken', token)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userRole', user.role)
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userName', user.name)

      return { token, user }
    } catch (error) {
      throw error
    }
  }

  // Social login (Google/Microsoft)
  async socialLogin(provider, token) {
    try {
      const response = await api.post(`/auth/${provider}`, { token })
      const { user } = response.data

      // Store authentication data
      localStorage.setItem('authToken', token)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userRole', user.role)
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userName', user.name)

      return { user }
    } catch (error) {
      throw error
    }
  }

  // Logout
  logout() {
    localStorage.removeItem('authToken')
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
  }

  // Check if user is authenticated
  isAuthenticated() {
    return localStorage.getItem('isAuthenticated') === 'true'
  }

  // Get current user role
  getUserRole() {
    return localStorage.getItem('userRole')
  }

  // Get current user
  getCurrentUser() {
    const isAuthenticated = this.isAuthenticated()
    const role = this.getUserRole()

    if (!isAuthenticated || !role) {
      return null
    }

    return {
      name: localStorage.getItem('userName'),
      email: localStorage.getItem('userEmail'),
      role: role
    }
  }

  // Check if user has specific role
  hasRole(requiredRole) {
    const userRole = this.getUserRole()
    return userRole === requiredRole
  }

  // Check if user has any of the required roles
  hasAnyRole(requiredRoles) {
    const userRole = this.getUserRole()
    return requiredRoles.includes(userRole)
  }

  // RBAC: Check if user can access a resource
  canAccess(resource, action = 'read') {
    const userRole = this.getUserRole()

    // Define permissions matrix
    const permissions = {
      customer: {
        appointments: ['read', 'create', 'update'],
        profile: ['read', 'update'],
        quotes: ['read'],
        services: ['read']
      },
      employee: {
        appointments: ['read', 'update'],
        customers: ['read'],
        vehicles: ['read'],
        services: ['read', 'update'],
        profile: ['read', 'update']
      },
      admin: {
        appointments: ['read', 'create', 'update', 'delete'],
        customers: ['read', 'create', 'update', 'delete'],
        vehicles: ['read', 'create', 'update', 'delete'],
        services: ['read', 'create', 'update', 'delete'],
        users: ['read', 'create', 'update', 'delete'],
        reports: ['read'],
        settings: ['read', 'update'],
        profile: ['read', 'update']
      }
    }

    const userPermissions = permissions[userRole]
    return userPermissions && userPermissions[resource]?.includes(action)
  }

  // Validate token with backend
  async validateToken() {
    try {
      const response = await api.get('/auth/validate')
      return response.data.valid
    } catch (error) {
      this.logout()
      return false
    }
  }

  // Refresh token
  async refreshToken() {
    try {
      const response = await api.post('/auth/refresh')
      const { token } = response.data
      localStorage.setItem('authToken', token)
      return token
    } catch (error) {
      this.logout()
      throw error
    }
  }
}

export default new AuthService()