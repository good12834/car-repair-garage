const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff, authorizeCustomerAccess } = require('../middleware/auth');
const { validateCustomer, validatePagination, validateSearch } = require('../middleware/validation');

// GET /api/customers - Get all customers (staff only)
router.get('/', authenticateToken, requireStaff, validatePagination, validateSearch, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT c.*, u.name as user_name, u.is_active as user_active
      FROM customers c
      LEFT JOIN users u ON c.user_id = u.id
    `;
    let countQuery = 'SELECT COUNT(*) as total FROM customers c LEFT JOIN users u ON c.user_id = u.id';
    let queryParams = [];

    // Add search functionality
    if (search) {
      const searchCondition = `
        WHERE (c.first_name LIKE ? OR c.last_name LIKE ? OR c.email LIKE ? OR c.phone LIKE ?)
      `;
      query += searchCondition;
      countQuery += searchCondition;
      const searchTerm = `%${search}%`;
      queryParams = [searchTerm, searchTerm, searchTerm, searchTerm];
    }

    // Add ordering and pagination
    query += ' ORDER BY c.created_at DESC LIMIT ? OFFSET ?';
    queryParams.push(parseInt(limit), offset);

    // Execute queries
    const [customersResult, countResult] = await Promise.all([
      executeQuery(query, queryParams),
      executeQuery(countQuery, search ? queryParams.slice(0, 4) : [])
    ]);

    if (!customersResult.success || !countResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch customers'
      });
    }

    const total = countResult.data[0].total;
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: customersResult.data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get customers error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customers'
    });
  }
});

// GET /api/customers/:id - Get customer by ID
router.get('/:id', authenticateToken, authorizeCustomerAccess, async (req, res) => {
  try {
    const customerId = req.params.id;

    const query = `
      SELECT c.*, u.name as user_name, u.email as user_email, u.is_active as user_active
      FROM customers c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `;

    const result = await executeQuery(query, [customerId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch customer'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }

    res.json({
      success: true,
      data: result.data[0]
    });
  } catch (error) {
    console.error('Get customer error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customer'
    });
  }
});

// POST /api/customers - Create new customer (staff only)
router.post('/', authenticateToken, requireStaff, validateCustomer, async (req, res) => {
  try {
    const {
      user_id,
      first_name,
      last_name,
      email,
      phone,
      address,
      city,
      state,
      zip_code,
      date_of_birth,
      emergency_contact_name,
      emergency_contact_phone,
      notes
    } = req.body;

    // Check if email already exists
    const emailCheck = await executeQuery('SELECT id FROM customers WHERE email = ?', [email]);
    if (!emailCheck.success) {
      return res.status(500).json({
        success: false,
        error: 'Database error'
      });
    }

    if (emailCheck.data.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Email already exists'
      });
    }

    const query = `
      INSERT INTO customers (
        user_id, first_name, last_name, email, phone, address, city, state, zip_code,
        date_of_birth, emergency_contact_name, emergency_contact_phone, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      user_id || null,
      first_name,
      last_name,
      email,
      phone,
      address || null,
      city || null,
      state || null,
      zip_code || null,
      date_of_birth || null,
      emergency_contact_name || null,
      emergency_contact_phone || null,
      notes || null
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create customer'
      });
    }

    // Fetch the created customer
    const newCustomer = await executeQuery(
      'SELECT * FROM customers WHERE id = ?',
      [result.data.insertId]
    );

    res.status(201).json({
      success: true,
      data: newCustomer.data[0],
      message: 'Customer created successfully'
    });
  } catch (error) {
    console.error('Create customer error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create customer'
    });
  }
});

// PUT /api/customers/:id - Update customer
router.put('/:id', authenticateToken, authorizeCustomerAccess, validateCustomer, async (req, res) => {
  try {
    const customerId = req.params.id;
    const {
      first_name,
      last_name,
      email,
      phone,
      address,
      city,
      state,
      zip_code,
      date_of_birth,
      emergency_contact_name,
      emergency_contact_phone,
      notes
    } = req.body;

    // Check if customer exists
    const existingCustomer = await executeQuery('SELECT id FROM customers WHERE id = ?', [customerId]);
    if (!existingCustomer.success || existingCustomer.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }

    // Check if email already exists for another customer
    const emailCheck = await executeQuery(
      'SELECT id FROM customers WHERE email = ? AND id != ?',
      [email, customerId]
    );
    if (!emailCheck.success) {
      return res.status(500).json({
        success: false,
        error: 'Database error'
      });
    }

    if (emailCheck.data.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Email already exists'
      });
    }

    const query = `
      UPDATE customers SET
        first_name = ?, last_name = ?, email = ?, phone = ?, address = ?,
        city = ?, state = ?, zip_code = ?, date_of_birth = ?,
        emergency_contact_name = ?, emergency_contact_phone = ?, notes = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const values = [
      first_name,
      last_name,
      email,
      phone,
      address || null,
      city || null,
      state || null,
      zip_code || null,
      date_of_birth || null,
      emergency_contact_name || null,
      emergency_contact_phone || null,
      notes || null,
      customerId
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update customer'
      });
    }

    // Fetch the updated customer
    const updatedCustomer = await executeQuery(
      'SELECT * FROM customers WHERE id = ?',
      [customerId]
    );

    res.json({
      success: true,
      data: updatedCustomer.data[0],
      message: 'Customer updated successfully'
    });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update customer'
    });
  }
});

// DELETE /api/customers/:id - Delete customer (admin only)
router.delete('/:id', authenticateToken, requireStaff, async (req, res) => {
  try {
    const customerId = req.params.id;

    // Check if customer exists
    const existingCustomer = await executeQuery('SELECT id FROM customers WHERE id = ?', [customerId]);
    if (!existingCustomer.success || existingCustomer.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }

    // Check for related records (vehicles, appointments, etc.)
    const relatedRecords = await Promise.all([
      executeQuery('SELECT COUNT(*) as count FROM vehicles WHERE customer_id = ?', [customerId]),
      executeQuery('SELECT COUNT(*) as count FROM appointments WHERE customer_id = ?', [customerId]),
      executeQuery('SELECT COUNT(*) as count FROM work_orders WHERE customer_id = ?', [customerId])
    ]);

    const hasRelatedRecords = relatedRecords.some(result => 
      result.success && result.data[0].count > 0
    );

    if (hasRelatedRecords) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete customer with existing vehicles, appointments, or work orders'
      });
    }

    const result = await executeQuery('DELETE FROM customers WHERE id = ?', [customerId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete customer'
      });
    }

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete customer'
    });
  }
});

// GET /api/customers/:id/vehicles - Get customer's vehicles
router.get('/:id/vehicles', authenticateToken, authorizeCustomerAccess, async (req, res) => {
  try {
    const customerId = req.params.id;

    const query = `
      SELECT v.*, 
        (SELECT COUNT(*) FROM appointments WHERE vehicle_id = v.id) as appointment_count,
        (SELECT MAX(appointment_date) FROM appointments WHERE vehicle_id = v.id) as last_service_date
      FROM vehicles v
      WHERE v.customer_id = ?
      ORDER BY v.created_at DESC
    `;

    const result = await executeQuery(query, [customerId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch customer vehicles'
      });
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get customer vehicles error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customer vehicles'
    });
  }
});

// GET /api/customers/:id/appointments - Get customer's appointments
router.get('/:id/appointments', authenticateToken, authorizeCustomerAccess, async (req, res) => {
  try {
    const customerId = req.params.id;
    const { status, limit = 10 } = req.query;

    let query = `
      SELECT a.*, v.make, v.model, v.year, v.license_plate,
        s.name as service_name, s.base_price as service_price,
        u.name as technician_name
      FROM appointments a
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
      WHERE a.customer_id = ?
    `;

    let queryParams = [customerId];

    if (status) {
      query += ' AND a.status = ?';
      queryParams.push(status);
    }

    query += ' ORDER BY a.appointment_date DESC, a.appointment_time DESC LIMIT ?';
    queryParams.push(parseInt(limit));

    const result = await executeQuery(query, queryParams);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch customer appointments'
      });
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get customer appointments error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customer appointments'
    });
  }
});

module.exports = router;