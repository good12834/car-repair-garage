// src/contexts/NotificationContext.jsx
import React, { createContext, useContext, useReducer } from 'react';

const NotificationContext = createContext();

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, { 
          ...action.payload, 
          id: Date.now() + Math.random(),
          timestamp: new Date()
        }]
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notification => notification.id !== action.payload)
      };
    case 'CLEAR_ALL_NOTIFICATIONS':
      return {
        ...state,
        notifications: []
      };
    case 'MARK_AS_READ':
      return {
        ...state,
        notifications: state.notifications.map(notification =>
          notification.id === action.payload 
            ? { ...notification, read: true }
            : notification
        )
      };
    case 'MARK_ALL_AS_READ':
      return {
        ...state,
        notifications: state.notifications.map(notification => ({
          ...notification,
          read: true
        }))
      };
    default:
      return state;
  }
};

const initialState = {
  notifications: []
};

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  const addNotification = (notification) => {
    const id = Date.now() + Math.random();
    const fullNotification = {
      id,
      type: 'info',
      duration: 5000,
      dismissible: true,
      ...notification
    };

    dispatch({ type: 'ADD_NOTIFICATION', payload: fullNotification });
    
    // Auto remove after duration
    if (fullNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, fullNotification.duration);
    }

    return id;
  };

  const removeNotification = (id) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  };

  const clearAllNotifications = () => {
    dispatch({ type: 'CLEAR_ALL_NOTIFICATIONS' });
  };

  const markAsRead = (id) => {
    dispatch({ type: 'MARK_AS_READ', payload: id });
  };

  const markAllAsRead = () => {
    dispatch({ type: 'MARK_ALL_AS_READ' });
  };

  // Helper methods for different notification types
  const showSuccess = (message, options = {}) => {
    return addNotification({
      type: 'success',
      title: 'Success',
      message,
      ...options
    });
  };

  const showError = (message, options = {}) => {
    return addNotification({
      type: 'danger',
      title: 'Error',
      message,
      ...options
    });
  };

  const showWarning = (message, options = {}) => {
    return addNotification({
      type: 'warning',
      title: 'Warning',
      message,
      ...options
    });
  };

  const showInfo = (message, options = {}) => {
    return addNotification({
      type: 'info',
      title: 'Information',
      message,
      ...options
    });
  };

  const showLoading = (message, options = {}) => {
    return addNotification({
      type: 'info',
      title: 'Loading',
      message,
      duration: 0, // Don't auto-dismiss
      dismissible: false,
      ...options
    });
  };

  const value = {
    notifications: state.notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
    markAsRead,
    markAllAsRead,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showLoading,
    unreadCount: state.notifications.filter(n => !n.read).length
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

// Bootstrap Notification Container Component
const NotificationContainer = () => {
  const { notifications, removeNotification, markAsRead } = useNotification();

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return 'fas fa-check-circle';
      case 'danger':
        return 'fas fa-exclamation-circle';
      case 'warning':
        return 'fas fa-exclamation-triangle';
      case 'info':
        return 'fas fa-info-circle';
      default:
        return 'fas fa-bell';
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  if (notifications.length === 0) return null;

  return (
    <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 1060, maxWidth: '400px' }}>
      <div className="toast-container">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`toast show mb-2 ${notification.read ? 'opacity-75' : ''}`}
            role="alert"
            onClick={() => handleNotificationClick(notification)}
            style={{ cursor: 'pointer' }}
          >
            <div className={`toast-header bg-${notification.type} text-white`}>
              <i className={`${getIcon(notification.type)} me-2`}></i>
              <strong className="me-auto">{notification.title}</strong>
              <small className="text-white-50">
                {notification.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </small>
              {notification.dismissible && (
                <button
                  type="button"
                  className="btn-close btn-close-white ms-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeNotification(notification.id);
                  }}
                  aria-label="Close"
                ></button>
              )}
            </div>
            <div className="toast-body">
              {notification.message}
              {notification.action && (
                <div className="mt-2">
                  <button
                    className={`btn btn-${notification.type} btn-sm`}
                    onClick={(e) => {
                      e.stopPropagation();
                      notification.action.onClick();
                      if (notification.action.dismiss) {
                        removeNotification(notification.id);
                      }
                    }}
                  >
                    {notification.action.label}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Notification Center Component (for dropdown)
export const NotificationCenter = () => {
  const { 
    notifications, 
    removeNotification, 
    markAsRead, 
    markAllAsRead, 
    clearAllNotifications,
    unreadCount 
  } = useNotification();

  const getBadgeClass = (type) => {
    switch (type) {
      case 'success': return 'bg-success';
      case 'danger': return 'bg-danger';
      case 'warning': return 'bg-warning';
      case 'info': return 'bg-info';
      default: return 'bg-secondary';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="dropdown">
      <button
        className="btn btn-outline-secondary position-relative dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <i className="fas fa-bell"></i>
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount}
          </span>
        )}
      </button>
      <div className="dropdown-menu dropdown-menu-end p-0" style={{ width: '350px' }}>
        <div className="card border-0">
          <div className="card-header bg-light d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Notifications</h6>
            <div className="d-flex gap-1">
              {unreadCount > 0 && (
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={markAllAsRead}
                >
                  Mark all read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={clearAllNotifications}
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
          <div className="card-body p-0" style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div className="text-center py-4">
                <i className="fas fa-bell-slash text-muted fa-2x mb-2"></i>
                <p className="text-muted mb-0">No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`border-bottom p-3 ${notification.read ? 'bg-light' : 'bg-white'}`}
                  onClick={() => markAsRead(notification.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="d-flex align-items-start">
                    <span className={`badge ${getBadgeClass(notification.type)} me-2 mt-1`}>
                      <i className={getIcon(notification.type)}></i>
                    </span>
                    <div className="flex-grow-1">
                      <h6 className="mb-1 small">{notification.title}</h6>
                      <p className="mb-1 small text-muted">{notification.message}</p>
                      <small className="text-muted">
                        {formatTime(notification.timestamp)}
                      </small>
                    </div>
                    <button
                      className="btn btn-sm btn-link text-muted"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeNotification(notification.id);
                      }}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                </div>
              )).reverse() // Show newest first
            )}
          </div>
          {notifications.length > 0 && (
            <div className="card-footer bg-light text-center">
              <small className="text-muted">
                {notifications.length} notification{notifications.length !== 1 ? 's' : ''}
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Hook for easy notification usage
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

// Higher Order Component for showing loading states
export const withNotification = (Component) => {
  return function WrappedComponent(props) {
    const notification = useNotification();
    return <Component {...props} notification={notification} />;
  };
};

// Helper function to get icon based on type
const getIcon = (type) => {
  switch (type) {
    case 'success':
      return 'fas fa-check-circle';
    case 'danger':
      return 'fas fa-exclamation-circle';
    case 'warning':
      return 'fas fa-exclamation-triangle';
    case 'info':
      return 'fas fa-info-circle';
    default:
      return 'fas fa-bell';
  }
};