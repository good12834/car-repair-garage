const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff, optionalAuth } = require('../middleware/auth');
const { validateService, validatePagination, validateSearch } = require('../middleware/validation');

// GET /api/services - Get all services
router.get('/', optionalAuth, validatePagination, validateSearch, async (req, res) => {
  try {
    const { page = 1, limit = 50, search = '', category_id, is_active = 'true' } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT s.*, sc.name as category_name
      FROM services s
      LEFT JOIN service_categories sc ON s.category_id = sc.id
    `;
    let countQuery = `
      SELECT COUNT(*) as total
      FROM services s
      LEFT JOIN service_categories sc ON s.category_id = sc.id
    `;
    
    let conditions = [];
    let queryParams = [];

    // Filter by active status
    if (is_active !== 'all') {
      conditions.push('s.is_active = ?');
      queryParams.push(is_active === 'true');
    }

    // Filter by category
    if (category_id) {
      conditions.push('s.category_id = ?');
      queryParams.push(category_id);
    }

    // Add search functionality
    if (search) {
      conditions.push('(s.name LIKE ? OR s.description LIKE ? OR sc.name LIKE ?)');
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm);
    }

    // Add conditions to queries
    if (conditions.length > 0) {
      const whereClause = ' WHERE ' + conditions.join(' AND ');
      query += whereClause;
      countQuery += whereClause;
    }

    // Add ordering and pagination
    query += ' ORDER BY s.name ASC LIMIT ? OFFSET ?';
    queryParams.push(parseInt(limit), offset);

    // Execute queries
    const [servicesResult, countResult] = await Promise.all([
      executeQuery(query, queryParams),
      executeQuery(countQuery, queryParams.slice(0, -2)) // Remove limit and offset for count
    ]);

    if (!servicesResult.success || !countResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch services'
      });
    }

    const total = countResult.data[0].total;
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: servicesResult.data,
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
    console.error('Get services error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch services'
    });
  }
});

// GET /api/services/:id - Get service by ID
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const serviceId = req.params.id;

    const query = `
      SELECT s.*, sc.name as category_name
      FROM services s
      LEFT JOIN service_categories sc ON s.category_id = sc.id
      WHERE s.id = ?
    `;

    const result = await executeQuery(query, [serviceId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch service'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Service not found'
      });
    }

    res.json({
      success: true,
      data: result.data[0]
    });
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch service'
    });
  }
});

// POST /api/services - Create new service (staff only)
router.post('/', authenticateToken, requireStaff, validateService, async (req, res) => {
  try {
    const {
      name,
      description,
      base_price,
      estimated_duration,
      category_id,
      labor_rate,
      parts_markup_percentage
    } = req.body;

    const query = `
      INSERT INTO services (
        name, description, base_price, estimated_duration, category_id,
        labor_rate, parts_markup_percentage
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      name,
      description,
      base_price,
      estimated_duration || null,
      category_id || null,
      labor_rate || null,
      parts_markup_percentage || 20.00
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create service'
      });
    }

    // Fetch the created service with category info
    const newService = await executeQuery(`
      SELECT s.*, sc.name as category_name
      FROM services s
      LEFT JOIN service_categories sc ON s.category_id = sc.id
      WHERE s.id = ?
    `, [result.data.insertId]);

    res.status(201).json({
      success: true,
      data: newService.data[0],
      message: 'Service created successfully'
    });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create service'
    });
  }
});

// PUT /api/services/:id - Update service (staff only)
router.put('/:id', authenticateToken, requireStaff, async (req, res) => {
  try {
    const serviceId = req.params.id;
    const {
      name,
      description,
      base_price,
      estimated_duration,
      category_id,
      labor_rate,
      parts_markup_percentage,
      is_active
    } = req.body;

    // Check if service exists
    const existingService = await executeQuery('SELECT id FROM services WHERE id = ?', [serviceId]);
    if (!existingService.success || existingService.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Service not found'
      });
    }

    const query = `
      UPDATE services SET
        name = COALESCE(?, name),
        description = COALESCE(?, description),
        base_price = COALESCE(?, base_price),
        estimated_duration = COALESCE(?, estimated_duration),
        category_id = COALESCE(?, category_id),
        labor_rate = COALESCE(?, labor_rate),
        parts_markup_percentage = COALESCE(?, parts_markup_percentage),
        is_active = COALESCE(?, is_active),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const values = [
      name,
      description,
      base_price,
      estimated_duration,
      category_id,
      labor_rate,
      parts_markup_percentage,
      is_active,
      serviceId
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update service'
      });
    }

    // Fetch the updated service with category info
    const updatedService = await executeQuery(`
      SELECT s.*, sc.name as category_name
      FROM services s
      LEFT JOIN service_categories sc ON s.category_id = sc.id
      WHERE s.id = ?
    `, [serviceId]);

    res.json({
      success: true,
      data: updatedService.data[0],
      message: 'Service updated successfully'
    });
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update service'
    });
  }
});

// DELETE /api/services/:id - Delete service (staff only)
router.delete('/:id', authenticateToken, requireStaff, async (req, res) => {
  try {
    const serviceId = req.params.id;

    // Check if service exists
    const existingService = await executeQuery('SELECT id FROM services WHERE id = ?', [serviceId]);
    if (!existingService.success || existingService.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Service not found'
      });
    }

    // Check for related records
    const relatedRecords = await Promise.all([
      executeQuery('SELECT COUNT(*) as count FROM appointments WHERE service_id = ?', [serviceId]),
      executeQuery('SELECT COUNT(*) as count FROM work_order_services WHERE service_id = ?', [serviceId])
    ]);

    const hasRelatedRecords = relatedRecords.some(result =>
      result.success && result.data[0].count > 0
    );

    if (hasRelatedRecords) {
      // Instead of deleting, deactivate the service
      const result = await executeQuery(
        'UPDATE services SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [serviceId]
      );

      if (!result.success) {
        return res.status(500).json({
          success: false,
          error: 'Failed to deactivate service'
        });
      }

      return res.json({
        success: true,
        message: 'Service deactivated successfully (has related records)'
      });
    }

    // Safe to delete
    const result = await executeQuery('DELETE FROM services WHERE id = ?', [serviceId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete service'
      });
    }

    res.json({
      success: true,
      message: 'Service deleted successfully'
    });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete service'
    });
  }
});

// GET /api/services/categories - Get service categories
router.get('/categories/list', optionalAuth, async (req, res) => {
  try {
    const query = 'SELECT * FROM service_categories ORDER BY name ASC';
    const result = await executeQuery(query);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch service categories'
      });
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get service categories error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch service categories'
    });
  }
});

module.exports = router;