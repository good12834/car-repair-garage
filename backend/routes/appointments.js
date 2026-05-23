const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff, authorizeCustomerAccess, optionalAuth } = require('../middleware/auth');
const { validateAppointment, validateBooking, validatePagination, validateSearch } = require('../middleware/validation');

// GET /api/appointments - Get all appointments
router.get('/', authenticateToken, validatePagination, validateSearch, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      status,
      customer_id,
      vehicle_id,
      service_id,
      technician_id,
      date_from,
      date_to
    } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT a.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        s.name as service_name,
        s.base_price as service_price,
        s.estimated_duration,
        u.name as technician_name
      FROM appointments a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
    `;
    
    let countQuery = `
      SELECT COUNT(*) as total
      FROM appointments a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
    `;
    
    let conditions = [];
    let queryParams = [];

    // For customers, only show their own appointments
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (customerResult.success && customerResult.data.length > 0) {
        conditions.push('a.customer_id = ?');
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
        CONCAT(c.first_name, ' ', c.last_name) LIKE ? OR
        c.email LIKE ? OR
        c.phone LIKE ? OR
        CONCAT(v.year, ' ', v.make, ' ', v.model) LIKE ? OR
        v.license_plate LIKE ? OR
        s.name LIKE ?
      )`);
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm, searchTerm, searchTerm, searchTerm);
    }

    // Filter by status
    if (status) {
      conditions.push('a.status = ?');
      queryParams.push(status);
    }

    // Filter by customer
    if (customer_id) {
      conditions.push('a.customer_id = ?');
      queryParams.push(customer_id);
    }

    // Filter by vehicle
    if (vehicle_id) {
      conditions.push('a.vehicle_id = ?');
      queryParams.push(vehicle_id);
    }

    // Filter by service
    if (service_id) {
      conditions.push('a.service_id = ?');
      queryParams.push(service_id);
    }

    // Filter by technician
    if (technician_id) {
      conditions.push('a.assigned_technician_id = ?');
      queryParams.push(technician_id);
    }

    // Filter by date range
    if (date_from) {
      conditions.push('a.appointment_date >= ?');
      queryParams.push(date_from);
    }

    if (date_to) {
      conditions.push('a.appointment_date <= ?');
      queryParams.push(date_to);
    }

    // Add conditions to queries
    if (conditions.length > 0) {
      const whereClause = ' WHERE ' + conditions.join(' AND ');
      query += whereClause;
      countQuery += whereClause;
    }

    // Add ordering and pagination
    query += ' ORDER BY a.appointment_date DESC, a.appointment_time DESC LIMIT ? OFFSET ?';
    queryParams.push(parseInt(limit), offset);

    // Execute queries
    const [appointmentsResult, countResult] = await Promise.all([
      executeQuery(query, queryParams),
      executeQuery(countQuery, queryParams.slice(0, -2)) // Remove limit and offset for count
    ]);

    if (!appointmentsResult.success || !countResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch appointments'
      });
    }

    const total = countResult.data[0].total;
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: appointmentsResult.data,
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
    console.error('Get appointments error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch appointments'
    });
  }
});

// GET /api/appointments/:id - Get appointment by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const appointmentId = req.params.id;

    const query = `
      SELECT a.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        c.address as customer_address,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        v.color as vehicle_color,
        v.vin,
        s.name as service_name,
        s.description as service_description,
        s.base_price as service_price,
        s.estimated_duration,
        u.name as technician_name,
        u.email as technician_email
      FROM appointments a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
      WHERE a.id = ?
    `;

    const result = await executeQuery(query, [appointmentId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch appointment'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    const appointment = result.data[0];

    // Check authorization for customers
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== appointment.customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }
    }

    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch appointment'
    });
  }
});

// POST /api/appointments/book - Create new appointment (public booking)
router.post('/book', validateBooking, async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      vehicleInfo,
      serviceType,
      appointmentDate,
      appointmentTime,
      notes
    } = req.body;

    // Normalize phone number to (XXX) XXX-XXXX format
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    const normalizedPhone = `(${cleanedPhone.slice(0,3)}) ${cleanedPhone.slice(3,6)}-${cleanedPhone.slice(6)}`;

    // For public booking, we'll create a simplified appointment record
    // Staff can later convert this to a full appointment with proper customer/vehicle records
    const query = `
      INSERT INTO appointments (
        customer_id, vehicle_id, service_id, appointment_date, appointment_time,
        status, customer_notes, internal_notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // For public bookings, we'll use NULL for customer_id and vehicle_id initially
    // and store the info in notes for staff to process later
    const bookingNotes = `
      Public Booking Details:
      Customer: ${customerName}
      Email: ${customerEmail}
      Phone: ${normalizedPhone}
      Vehicle: ${vehicleInfo}
      Service: ${serviceType}
      ${notes ? `Additional Notes: ${notes}` : ''}
    `;

    const values = [
      null, // customer_id - to be filled by staff
      null, // vehicle_id - to be filled by staff
      null, // service_id - to be filled by staff
      appointmentDate,
      appointmentTime,
      'pending',
      notes || '',
      bookingNotes
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to book appointment'
      });
    }

    res.status(201).json({
      success: true,
      data: {
        id: result.data.insertId,
        customerName,
        customerEmail,
        customerPhone: normalizedPhone,
        vehicleInfo,
        serviceType,
        appointmentDate,
        appointmentTime,
        status: 'pending',
        notes
      },
      message: 'Appointment booked successfully. Our staff will contact you to confirm details.'
    });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to book appointment'
    });
  }
});

// POST /api/appointments - Create new appointment (staff only)
router.post('/', authenticateToken, requireStaff, validateAppointment, async (req, res) => {
  try {
    const {
      customer_id,
      vehicle_id,
      service_id,
      appointment_date,
      appointment_time,
      estimated_duration,
      status = 'pending',
      priority = 'medium',
      assigned_technician_id,
      customer_notes,
      internal_notes
    } = req.body;

    // Validate that customer exists
    const customerExists = await executeQuery('SELECT id FROM customers WHERE id = ?', [customer_id]);
    if (!customerExists.success || customerExists.data.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Customer not found'
      });
    }

    // Validate that vehicle exists and belongs to customer
    const vehicleExists = await executeQuery(
      'SELECT id FROM vehicles WHERE id = ? AND customer_id = ?',
      [vehicle_id, customer_id]
    );
    if (!vehicleExists.success || vehicleExists.data.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Vehicle not found or does not belong to customer'
      });
    }

    // Check for scheduling conflicts
    const conflictCheck = await executeQuery(`
      SELECT id FROM appointments
      WHERE appointment_date = ?
        AND appointment_time = ?
        AND assigned_technician_id = ?
        AND status NOT IN ('cancelled', 'completed')
    `, [appointment_date, appointment_time, assigned_technician_id]);

    if (conflictCheck.success && conflictCheck.data.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Technician is not available at the requested time'
      });
    }

    const query = `
      INSERT INTO appointments (
        customer_id, vehicle_id, service_id, appointment_date, appointment_time,
        estimated_duration, status, priority, assigned_technician_id,
        customer_notes, internal_notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      customer_id,
      vehicle_id,
      service_id || null,
      appointment_date,
      appointment_time,
      estimated_duration || null,
      status,
      priority,
      assigned_technician_id || null,
      customer_notes || null,
      internal_notes || null
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create appointment'
      });
    }

    // Fetch the created appointment with all related data
    const newAppointment = await executeQuery(`
      SELECT a.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        s.name as service_name,
        u.name as technician_name
      FROM appointments a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
      WHERE a.id = ?
    `, [result.data.insertId]);

    res.status(201).json({
      success: true,
      data: newAppointment.data[0],
      message: 'Appointment created successfully'
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create appointment'
    });
  }
});

// PUT /api/appointments/:id - Update appointment
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const {
      appointment_date,
      appointment_time,
      status,
      priority,
      assigned_technician_id,
      customer_notes,
      internal_notes,
      estimated_duration
    } = req.body;

    // Check if appointment exists
    const existingAppointment = await executeQuery('SELECT * FROM appointments WHERE id = ?', [appointmentId]);
    if (!existingAppointment.success || existingAppointment.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    const appointment = existingAppointment.data[0];

    // Check authorization for customers
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== appointment.customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }

      // Customers can only update certain fields
      if (appointment_date || appointment_time || assigned_technician_id || status) {
        return res.status(403).json({
          success: false,
          error: 'Customers cannot modify appointment scheduling details'
        });
      }
    }

    // Check for scheduling conflicts if date/time/technician is being changed
    if ((appointment_date || appointment_time || assigned_technician_id) && req.user.role !== 'customer') {
      const newDate = appointment_date || appointment.appointment_date;
      const newTime = appointment_time || appointment.appointment_time;
      const newTechId = assigned_technician_id || appointment.assigned_technician_id;

      if (newTechId) {
        const conflictCheck = await executeQuery(`
          SELECT id FROM appointments
          WHERE appointment_date = ?
            AND appointment_time = ?
            AND assigned_technician_id = ?
            AND id != ?
            AND status NOT IN ('cancelled', 'completed')
        `, [newDate, newTime, newTechId, appointmentId]);

        if (conflictCheck.success && conflictCheck.data.length > 0) {
          return res.status(400).json({
            success: false,
            error: 'Technician is not available at the requested time'
          });
        }
      }
    }

    const query = `
      UPDATE appointments SET
        appointment_date = COALESCE(?, appointment_date),
        appointment_time = COALESCE(?, appointment_time),
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        assigned_technician_id = COALESCE(?, assigned_technician_id),
        customer_notes = COALESCE(?, customer_notes),
        internal_notes = COALESCE(?, internal_notes),
        estimated_duration = COALESCE(?, estimated_duration),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const values = [
      appointment_date,
      appointment_time,
      status,
      priority,
      assigned_technician_id,
      customer_notes,
      internal_notes,
      estimated_duration,
      appointmentId
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update appointment'
      });
    }

    // Fetch the updated appointment with all related data
    const updatedAppointment = await executeQuery(`
      SELECT a.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        s.name as service_name,
        u.name as technician_name
      FROM appointments a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
      WHERE a.id = ?
    `, [appointmentId]);

    res.json({
      success: true,
      data: updatedAppointment.data[0],
      message: 'Appointment updated successfully'
    });
  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update appointment'
    });
  }
});

// DELETE /api/appointments/:id - Delete appointment
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const appointmentId = req.params.id;

    // Check if appointment exists
    const existingAppointment = await executeQuery('SELECT * FROM appointments WHERE id = ?', [appointmentId]);
    if (!existingAppointment.success || existingAppointment.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    const appointment = existingAppointment.data[0];

    // Check authorization for customers
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);
      
      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== appointment.customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }

      // Customers can only cancel appointments, not delete them
      if (appointment.status === 'completed' || appointment.status === 'in_progress') {
        return res.status(400).json({
          success: false,
          error: 'Cannot delete completed or in-progress appointments'
        });
      }
    }

    // Check for related work orders
    const workOrderCheck = await executeQuery(
      'SELECT COUNT(*) as count FROM work_orders WHERE appointment_id = ?',
      [appointmentId]
    );

    if (workOrderCheck.success && workOrderCheck.data[0].count > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete appointment with associated work orders'
      });
    }

    const result = await executeQuery('DELETE FROM appointments WHERE id = ?', [appointmentId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete appointment'
      });
    }

    res.json({
      success: true,
      message: 'Appointment deleted successfully'
    });
  } catch (error) {
    console.error('Delete appointment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete appointment'
    });
  }
});

module.exports = router;