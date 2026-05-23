import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = ({ title, subtitle }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)

  const notifications = [
    { id: 1, message: 'New appointment scheduled for today', time: '5 min ago', unread: true },
    { id: 2, message: 'Service completed for Toyota Camry', time: '1 hour ago', unread: true },
    { id: 3, message: 'Payment received from John Doe', time: '2 hours ago', unread: false },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
  }

  return (
    <header className="bg-white shadow-sm border-bottom">
      <div className="container-fluid">
        <div className="row align-items-center py-3">
          {/* Title Section */}
          <div className="col-md-4 mb-3 mb-md-0">
            <div className="d-flex flex-column">
              <h1 className="h3 mb-1 text-dark fw-bold text-truncate">{title}</h1>
              {subtitle && <p className="text-muted small mb-0 text-truncate">{subtitle}</p>}
            </div>
          </div>

          {/* Search Bar - Hidden on mobile, shown on larger screens */}
          <div className="col-md-4 d-none d-md-block">
            <form onSubmit={handleSearch} className="position-relative">
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0">
                  <i className="fas fa-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search customers, vehicles, appointments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
          </div>

          {/* Header Actions */}
          <div className="col-md-4">
            <div className="d-flex align-items-center justify-content-end gap-2">
              {/* Quick Actions - Hidden on small screens */}
              <div className="d-none d-sm-flex gap-2">
                <Link to="/appointments" className="text-decoration-none">
                  <button className="btn btn-success btn-sm d-flex align-items-center">
                    <i className="fas fa-plus me-1"></i>
                    <span className="d-none d-lg-inline">New Appointment</span>
                    <span className="d-lg-none">New</span>
                  </button>
                </Link>
                <Link to="/customers" className="text-decoration-none">
                  <button className="btn btn-outline-secondary btn-sm d-flex align-items-center">
                    <i className="fas fa-user-plus me-1"></i>
                    <span className="d-none d-lg-inline">Add Customer</span>
                    <span className="d-lg-none">Add</span>
                  </button>
                </Link>
              </div>

              {/* Mobile Search Button */}
              <button className="btn btn-outline-secondary d-md-none btn-sm">
                <i className="fas fa-search"></i>
              </button>

              {/* Notifications */}
              <div className="dropdown">
                <button
                  className="btn btn-outline-secondary position-relative btn-sm"
                  onClick={() => setShowNotifications(!showNotifications)}
                  type="button"
                >
                  <i className="fas fa-bell"></i>
                  {unreadCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="dropdown-menu show position-absolute end-0 mt-2" style={{ minWidth: '320px' }}>
                    <div className="dropdown-header">
                      <h6 className="mb-0">Notifications</h6>
                    </div>
                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`dropdown-item ${notification.unread ? 'bg-light' : ''}`}
                        >
                          <div className="d-flex w-100 justify-content-between">
                            <p className="mb-1 small">{notification.message}</p>
                          </div>
                          <small className="text-muted">{notification.time}</small>
                        </div>
                      ))}
                    </div>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item text-center text-primary">
                      View all notifications
                    </button>
                  </div>
                )}
              </div>

              {/* User Profile */}
              <div className="dropdown">
                <button
                  className="btn btn-link text-dark text-decoration-none dropdown-toggle d-flex align-items-center"
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  type="button"
                >
                  <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center me-2" style={{ width: '32px', height: '32px' }}>
                    <span className="text-white small fw-medium">JD</span>
                  </div>
                </button>

                {/* Profile Dropdown */}
                {showProfileDropdown && (
                  <div className="dropdown-menu show position-absolute end-0 mt-2">
                    <div className="dropdown-header">
                      <h6 className="mb-0">John Doe</h6>
                      <small className="text-muted">Manager</small>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link to="/settings" className="dropdown-item">
                      <i className="fas fa-cog me-2"></i>Settings
                    </Link>
                    <button
                      onClick={() => {
                        localStorage.removeItem('isAuthenticated')
                        localStorage.removeItem('userRole')
                        window.location.href = '/'
                      }}
                      className="dropdown-item text-danger"
                    >
                      <i className="fas fa-sign-out-alt me-2"></i>Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="row d-md-none">
          <div className="col-12">
            <form onSubmit={handleSearch}>
              <div className="input-group mb-3">
                <span className="input-group-text bg-transparent">
                  <i className="fas fa-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search customers, vehicles, appointments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header