const jwt = require('jsonwebtoken');
const { executeQuery } = require('../config/database');

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Access token required'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_here');
    
    // Get user details from database
    const userQuery = 'SELECT id, name, email, role, is_active FROM users WHERE id = ? AND is_active = TRUE';
    const userResult = await executeQuery(userQuery, [decoded.userId]);
    
    if (!userResult.success || userResult.data.length === 0) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token or user not found'
      });
    }

    // Add user info to request object
    req.user = userResult.data[0];
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expired'
      });
    } else if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
    
    console.error('Authentication error:', error);
    return res.status(500).json({
      success: false,
      error: 'Authentication failed'
    });
  }
};

// Middleware to check user roles
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions'
      });
    }

    next();
  };
};

// Middleware to check if user is admin
const requireAdmin = authorizeRoles('admin');

// Middleware to check if user is admin or employee
const requireStaff = authorizeRoles('admin', 'employee');

// Middleware to check if user can access customer data
const authorizeCustomerAccess = async (req, res, next) => {
  try {
    const customerId = req.params.customerId || req.body.customer_id || req.query.customer_id;
    
    // Admin and employees can access all customer data
    if (req.user.role === 'admin' || req.user.role === 'employee') {
      return next();
    }
    
    // Customers can only access their own data
    if (req.user.role === 'customer') {
      // Get customer record associated with this user
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0) {
        return res.status(403).json({
          success: false,
          error: 'Customer record not found'
        });
      }
      
      const userCustomerId = customerResult.data[0].id;
      
      // Check if the requested customer ID matches the user's customer ID
      if (customerId && parseInt(customerId) !== userCustomerId) {
        return res.status(403).json({
          success: false,
          error: 'Access denied to customer data'
        });
      }
      
      // Add customer ID to request for convenience
      req.customerAccess = { customerId: userCustomerId };
    }
    
    next();
  } catch (error) {
    console.error('Customer authorization error:', error);
    return res.status(500).json({
      success: false,
      error: 'Authorization failed'
    });
  }
};

// Optional authentication (for public endpoints that can benefit from user context)
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_here');
      
      const userQuery = 'SELECT id, name, email, role, is_active FROM users WHERE id = ? AND is_active = TRUE';
      const userResult = await executeQuery(userQuery, [decoded.userId]);
      
      if (userResult.success && userResult.data.length > 0) {
        req.user = userResult.data[0];
      }
    }
    
    next();
  } catch (error) {
    // Ignore authentication errors for optional auth
    next();
  }
};

module.exports = {
  authenticateToken,
  authorizeRoles,
  requireAdmin,
  requireStaff,
  authorizeCustomerAccess,
  optionalAuth
};