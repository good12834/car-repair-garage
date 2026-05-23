const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Import database connection
const { testConnection } = require('./config/database');
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/vehicles', require('./routes/vehicles'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/appointments-simple', require('./routes/appointments-simple')); // Database-free booking for testing
app.use('/api/customers', require('./routes/customers'));
app.use('/api/invoices', require('./routes/invoices'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/garage-reports', require('./routes/garage-reports'));
app.use('/api/uploads', require('./routes/uploads'));
app.use('/api/payments', require('./routes/payments'));

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const dbConnected = await testConnection();
    res.json({
      status: 'OK',
      message: 'Server is running',
      database: dbConnected ? 'Connected' : 'Disconnected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: 'Server health check failed',
      error: error.message
    });
  }
});
// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    success: true,
    message: 'Car Repair Garage API Documentation',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /api/auth/login': 'User login',
        'POST /api/auth/register': 'User registration',
        'GET /api/auth/validate': 'Validate JWT token',
        'POST /api/auth/refresh': 'Refresh JWT token',
        'POST /api/auth/logout': 'User logout',
        'POST /api/auth/google': 'Google OAuth login',
        'POST /api/auth/microsoft': 'Microsoft OAuth login'
      },
      customers: {
        'GET /api/customers': 'Get all customers (staff only)',
        'GET /api/customers/:id': 'Get customer by ID',
        'POST /api/customers': 'Create new customer (staff only)',
        'PUT /api/customers/:id': 'Update customer',
        'DELETE /api/customers/:id': 'Delete customer (staff only)',
        'GET /api/customers/:id/vehicles': 'Get customer vehicles',
        'GET /api/customers/:id/appointments': 'Get customer appointments'
      },
      vehicles: {
        'GET /api/vehicles': 'Get all vehicles',
        'GET /api/vehicles/:id': 'Get vehicle by ID',
        'POST /api/vehicles': 'Create new vehicle',
        'PUT /api/vehicles/:id': 'Update vehicle',
        'DELETE /api/vehicles/:id': 'Delete vehicle'
      },
      services: {
        'GET /api/services': 'Get all services',
        'GET /api/services/:id': 'Get service by ID',
        'POST /api/services': 'Create new service',
        'PUT /api/services/:id': 'Update service',
        'DELETE /api/services/:id': 'Delete service'
      },
      appointments: {
        'GET /api/appointments': 'Get all appointments',
        'GET /api/appointments/:id': 'Get appointment by ID',
        'POST /api/appointments/book': 'Book new appointment',
        'PUT /api/appointments/:id': 'Update appointment',
        'DELETE /api/appointments/:id': 'Delete appointment'
      },
      invoices: {
        'GET /api/invoices': 'Get all invoices (staff only)',
        'GET /api/invoices/:id': 'Get invoice by ID',
        'POST /api/invoices': 'Create new invoice (staff only)',
        'PUT /api/invoices/:id': 'Update invoice (staff only)',
        'DELETE /api/invoices/:id': 'Delete invoice (staff only)',
        'POST /api/invoices/:id/payments': 'Add payment to invoice (staff only)',
        'GET /api/invoices/:id/pdf': 'Generate invoice PDF'
      },
      dashboard: {
        'GET /api/dashboard/stats': 'Get dashboard statistics (staff only)',
        'GET /api/dashboard/recent-activity': 'Get recent activity (staff only)',
        'GET /api/dashboard/revenue-chart': 'Get revenue chart data (staff only)',
        'GET /api/dashboard/appointment-chart': 'Get appointment chart data (staff only)',
        'GET /api/dashboard/service-popularity': 'Get service popularity data (staff only)',
        'GET /api/dashboard/upcoming-appointments': 'Get upcoming appointments (staff only)',
        'GET /api/dashboard/overdue-invoices': 'Get overdue invoices (staff only)'
      },
      reports: {
        'GET /api/reports/revenue': 'Revenue report (staff only)',
        'GET /api/reports/services': 'Service performance report (staff only)',
        'GET /api/reports/customers': 'Customer report (staff only)',
        'GET /api/reports/appointments': 'Appointment report (staff only)',
        'GET /api/reports/technician-performance': 'Technician performance report (staff only)'
      }
    }
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Car Repair Garage API',
    api: '/api',
    docs: '/api/docs',
    health: '/api/health'
  });
});

// Root API endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Car Repair Garage API',
    version: '1.0.0',
    docs: '/api/docs',
    health: '/api/health'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error occurred:', err);
  
  // Handle validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: err.message
    });
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: 'Invalid token'
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Token expired'
    });
  }
  
  // Handle database errors
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({
      success: false,
      error: 'Duplicate entry'
    });
  }
  
  // Default error response
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.originalUrl
  });
});

// Initialize server
const startServer = async () => {
  try {
    // Test database connection
    console.log('🔄 Testing database connection...');
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.warn('⚠️  Database connection failed, but server will start anyway');
    }
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/api/docs`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

module.exports = app;