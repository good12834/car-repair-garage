const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { validateLogin, validateRegister } = require('../middleware/validation');

// POST /api/auth/login - User login
router.post('/login', validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const userQuery = 'SELECT * FROM users WHERE email = ? AND is_active = TRUE';
    const userResult = await executeQuery(userQuery, [email]);

    if (!userResult.success || userResult.data.length === 0) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    const user = userResult.data[0];

    // Check password using bcrypt
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_here',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    // Return user data and token
    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: 'Login failed'
    });
  }
});

// POST /api/auth/register - User registration
router.post('/register', validateRegister, async (req, res) => {
  try {
    const { name, email, password, role = 'customer', phone, address } = req.body;

    // Check if user already exists
    const existingUserQuery = 'SELECT id FROM users WHERE email = ?';
    const existingUserResult = await executeQuery(existingUserQuery, [email]);

    if (!existingUserResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Database error'
      });
    }

    if (existingUserResult.data.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'User with this email already exists'
      });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const insertUserQuery = `
      INSERT INTO users (name, email, password, role, phone, address)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const insertResult = await executeQuery(insertUserQuery, [
      name, email, hashedPassword, role, phone || null, address || null
    ]);

    if (!insertResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create user'
      });
    }

    const userId = insertResult.data.insertId;

    // Generate JWT token
    const token = jwt.sign(
      { userId, email, role },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_here',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(201).json({
      success: true,
      data: {
        token,
        user: {
          id: userId,
          name,
          email,
          role
        }
      },
      message: 'User registered successfully'
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Registration failed'
    });
  }
});

// POST /api/auth/google - Google OAuth login
router.post('/google', async (req, res) => {
  try {
    const { token } = req.body;

    // In a real app, verify the Google token
    // For demo, create a mock user
    const mockUser = {
      id: 999,
      name: 'Google User',
      email: 'user@gmail.com',
      role: 'customer'
    };

    res.json({
      success: true,
      data: {
        token: 'mock_google_token_' + Date.now(),
        user: mockUser
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Google login failed'
    });
  }
});

// POST /api/auth/microsoft - Microsoft OAuth login
router.post('/microsoft', async (req, res) => {
  try {
    const { token } = req.body;

    // In a real app, verify the Microsoft token
    // For demo, create a mock user
    const mockUser = {
      id: 1000,
      name: 'Microsoft User',
      email: 'user@outlook.com',
      role: 'customer'
    };

    res.json({
      success: true,
      data: {
        token: 'mock_microsoft_token_' + Date.now(),
        user: mockUser
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Microsoft login failed'
    });
  }
});

// GET /api/auth/validate - Validate token
router.get('/validate', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_here');

    // Get user from database to ensure they still exist and are active
    const userQuery = 'SELECT id, name, email, role, is_active FROM users WHERE id = ?';
    const userResult = await executeQuery(userQuery, [decoded.userId]);

    if (!userResult.success || userResult.data.length === 0 || !userResult.data[0].is_active) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token or user not found'
      });
    }

    const user = userResult.data[0];

    res.json({
      success: true,
      data: {
        valid: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Invalid token'
    });
  }
});

// POST /api/auth/refresh - Refresh token
router.post('/refresh', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        error: 'Token is required'
      });
    }

    // Verify current token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_here');

    // Generate new token
    const newToken = jwt.sign(
      { userId: decoded.userId, email: decoded.email, role: decoded.role },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_here',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      data: { token: newToken }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Token refresh failed'
    });
  }
});

// POST /api/auth/logout - Logout (client-side token removal)
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});

module.exports = router;