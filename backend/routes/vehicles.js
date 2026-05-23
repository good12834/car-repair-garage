const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff, authorizeCustomerAccess } = require('../middleware/auth');
const { validateVehicle, validatePagination, validateSearch } = require('../middleware/validation');
const { uploadSingle, uploadMultiple, deleteFile, getFileUrl, getFilePath } = require('../middleware/upload');

// GET /api/vehicles - Get all vehicles
router.get('/', authenticateToken, validatePagination, validateSearch, async (req, res) => {
  try {
    const { page = 1, limit = 10, customer_id, search = '' } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT v.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        (SELECT COUNT(*) FROM appointments WHERE vehicle_id = v.id) as appointment_count,
        (SELECT MAX(appointment_date) FROM appointments WHERE vehicle_id = v.id) as last_service_date
      FROM vehicles v
      LEFT JOIN customers c ON v.customer_id = c.id
    `;
    
    let countQuery = `
      SELECT COUNT(*) as total
      FROM vehicles v
      LEFT JOIN customers c ON v.customer_id = c.id
    `;
    
    let conditions = [];
    let queryParams = [];

    // Filter by customer_id
    if (customer_id) {
      conditions.push('v.customer_id = ?');
      queryParams.push(customer_id);
    }

    // For customers, only show their own vehicles
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (customerResult.success && customerResult.data.length > 0) {
        conditions.push('v.customer_id = ?');
        queryParams.push(customerResult.data[0].id);
      } else {
        // Customer has no associated customer record
        return res.json({
          success: true,
          data: [],
          pagination: { page: 1, limit: parseInt(limit), total: 0, totalPages: 0 }
        });
      }
    }

    // Add search functionality
    if (search) {
      conditions.push(`(
        v.make LIKE ? OR v.model LIKE ? OR v.license_plate LIKE ? OR
        CONCAT(c.first_name, ' ', c.last_name) LIKE ?
      )`);
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }

    // Add conditions to queries
    if (conditions.length > 0) {
      const whereClause = ' WHERE ' + conditions.join(' AND ');
      query += whereClause;
      countQuery += whereClause;
    }

    // Add ordering and pagination
    query += ' ORDER BY v.created_at DESC LIMIT ? OFFSET ?';
    queryParams.push(parseInt(limit), offset);

    // Execute queries
    const [vehiclesResult, countResult] = await Promise.all([
      executeQuery(query, queryParams),
      executeQuery(countQuery, queryParams.slice(0, -2)) // Remove limit and offset for count
    ]);

    if (!vehiclesResult.success || !countResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch vehicles'
      });
    }

    const total = countResult.data[0].total;
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: vehiclesResult.data,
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
    console.error('Get vehicles error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch vehicles'
    });
  }
});

// GET /api/vehicles/:id - Get vehicle by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const vehicleId = req.params.id;

    const query = `
      SELECT v.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        c.address as customer_address
      FROM vehicles v
      LEFT JOIN customers c ON v.customer_id = c.id
      WHERE v.id = ?
    `;

    const result = await executeQuery(query, [vehicleId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch vehicle'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Vehicle not found'
      });
    }

    const vehicle = result.data[0];

    // Check authorization for customers
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== vehicle.customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }
    }

    res.json({
      success: true,
      data: vehicle
    });
  } catch (error) {
    console.error('Get vehicle error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch vehicle'
    });
  }
});

// POST /api/vehicles - Create new vehicle
router.post('/', authenticateToken, validateVehicle, async (req, res) => {
  try {
    const {
      customer_id,
      make,
      model,
      year,
      vin,
      license_plate,
      color,
      mileage,
      engine_type,
      transmission,
      fuel_type,
      insurance_company,
      insurance_policy,
      notes
    } = req.body;

    // For customers, ensure they can only create vehicles for themselves
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0) {
        return res.status(403).json({
          success: false,
          error: 'Customer record not found'
        });
      }

      if (customerResult.data[0].id !== parseInt(customer_id)) {
        return res.status(403).json({
          success: false,
          error: 'Cannot create vehicle for another customer'
        });
      }
    }

    // Check if customer exists
    const customerExists = await executeQuery('SELECT id FROM customers WHERE id = ?', [customer_id]);
    if (!customerExists.success || customerExists.data.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Customer not found'
      });
    }

    // Check for duplicate license plate or VIN
    const duplicateCheck = await executeQuery(
      'SELECT id FROM vehicles WHERE license_plate = ? OR (vin IS NOT NULL AND vin = ?)',
      [license_plate, vin || null]
    );

    if (duplicateCheck.success && duplicateCheck.data.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'License plate or VIN already exists'
      });
    }

    const query = `
      INSERT INTO vehicles (
        customer_id, make, model, year, vin, license_plate, color, mileage,
        engine_type, transmission, fuel_type, insurance_company, insurance_policy, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      customer_id,
      make,
      model,
      year,
      vin || null,
      license_plate,
      color || null,
      mileage || null,
      engine_type || null,
      transmission || null,
      fuel_type || null,
      insurance_company || null,
      insurance_policy || null,
      notes || null
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create vehicle'
      });
    }

    // Fetch the created vehicle with customer info
    const newVehicle = await executeQuery(`
      SELECT v.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email
      FROM vehicles v
      LEFT JOIN customers c ON v.customer_id = c.id
      WHERE v.id = ?
    `, [result.data.insertId]);

    res.status(201).json({
      success: true,
      data: newVehicle.data[0],
      message: 'Vehicle created successfully'
    });
  } catch (error) {
    console.error('Create vehicle error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create vehicle'
    });
  }
});

// PUT /api/vehicles/:id - Update vehicle
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const vehicleId = req.params.id;
    const {
      make,
      model,
      year,
      vin,
      license_plate,
      color,
      mileage,
      engine_type,
      transmission,
      fuel_type,
      insurance_company,
      insurance_policy,
      notes
    } = req.body;

    // Check if vehicle exists and get current data
    const existingVehicle = await executeQuery('SELECT * FROM vehicles WHERE id = ?', [vehicleId]);
    if (!existingVehicle.success || existingVehicle.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Vehicle not found'
      });
    }

    const vehicle = existingVehicle.data[0];

    // Check authorization for customers
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== vehicle.customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }
    }

    // Check for duplicate license plate or VIN (excluding current vehicle)
    if (license_plate || vin) {
      const duplicateCheck = await executeQuery(
        'SELECT id FROM vehicles WHERE (license_plate = ? OR (vin IS NOT NULL AND vin = ?)) AND id != ?',
        [license_plate || vehicle.license_plate, vin || vehicle.vin, vehicleId]
      );

      if (duplicateCheck.success && duplicateCheck.data.length > 0) {
        return res.status(400).json({
          success: false,
          error: 'License plate or VIN already exists'
        });
      }
    }

    const query = `
      UPDATE vehicles SET
        make = COALESCE(?, make),
        model = COALESCE(?, model),
        year = COALESCE(?, year),
        vin = COALESCE(?, vin),
        license_plate = COALESCE(?, license_plate),
        color = COALESCE(?, color),
        mileage = COALESCE(?, mileage),
        engine_type = COALESCE(?, engine_type),
        transmission = COALESCE(?, transmission),
        fuel_type = COALESCE(?, fuel_type),
        insurance_company = COALESCE(?, insurance_company),
        insurance_policy = COALESCE(?, insurance_policy),
        notes = COALESCE(?, notes),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const values = [
      make,
      model,
      year,
      vin,
      license_plate,
      color,
      mileage,
      engine_type,
      transmission,
      fuel_type,
      insurance_company,
      insurance_policy,
      notes,
      vehicleId
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update vehicle'
      });
    }

    // Fetch the updated vehicle with customer info
    const updatedVehicle = await executeQuery(`
      SELECT v.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email
      FROM vehicles v
      LEFT JOIN customers c ON v.customer_id = c.id
      WHERE v.id = ?
    `, [vehicleId]);

    res.json({
      success: true,
      data: updatedVehicle.data[0],
      message: 'Vehicle updated successfully'
    });
  } catch (error) {
    console.error('Update vehicle error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update vehicle'
    });
  }
});

// DELETE /api/vehicles/:id - Delete vehicle (staff only)
router.delete('/:id', authenticateToken, requireStaff, async (req, res) => {
  try {
    const vehicleId = req.params.id;

    // Check if vehicle exists
    const existingVehicle = await executeQuery('SELECT * FROM vehicles WHERE id = ?', [vehicleId]);
    if (!existingVehicle.success || existingVehicle.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Vehicle not found'
      });
    }

    // Check for related records
    const relatedRecords = await Promise.all([
      executeQuery('SELECT COUNT(*) as count FROM appointments WHERE vehicle_id = ?', [vehicleId]),
      executeQuery('SELECT COUNT(*) as count FROM work_orders WHERE vehicle_id = ?', [vehicleId]),
      executeQuery('SELECT COUNT(*) as count FROM vehicle_service_history WHERE vehicle_id = ?', [vehicleId])
    ]);

    const hasRelatedRecords = relatedRecords.some(result =>
      result.success && result.data[0].count > 0
    );

    if (hasRelatedRecords) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete vehicle with existing appointments, work orders, or service history'
      });
    }

    const result = await executeQuery('DELETE FROM vehicles WHERE id = ?', [vehicleId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete vehicle'
      });
    }

    res.json({
      success: true,
      message: 'Vehicle deleted successfully'
    });
  } catch (error) {
    console.error('Delete vehicle error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete vehicle'
    });
  }
});

module.exports = router;