const express = require('express');
const router = express.Router();

// In-memory storage for testing (will be lost on server restart)
let appointments = [];
let appointmentIdCounter = 1;

// POST /api/appointments/book - Create new appointment (no database required)
router.post('/book', (req, res) => {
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

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !vehicleInfo || !serviceType || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        error: 'All required fields must be provided'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address'
      });
    }

    // Validate phone format (accept various formats)
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (cleanedPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        error: 'Phone number must be a valid 10-digit number'
      });
    }
    // Normalize phone to (XXX) XXX-XXXX format
    const normalizedPhone = `(${cleanedPhone.slice(0,3)}) ${cleanedPhone.slice(3,6)}-${cleanedPhone.slice(6)}`;

    // Validate date (must be today or future)
    const appointmentDateObj = new Date(appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (appointmentDateObj < today) {
      return res.status(400).json({
        success: false,
        error: 'Appointment date cannot be in the past'
      });
    }

    // Create new appointment
    const newAppointment = {
      id: appointmentIdCounter++,
      customerName,
      customerEmail,
      customerPhone: normalizedPhone,
      vehicleInfo,
      serviceType,
      appointmentDate,
      appointmentTime,
      status: 'pending',
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    appointments.push(newAppointment);

    console.log(`📅 New appointment booked: ${customerName} - ${appointmentDate} ${appointmentTime}`);

    res.status(201).json({
      success: true,
      data: newAppointment,
      message: 'Appointment booked successfully! Our staff will contact you to confirm details.'
    });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to book appointment'
    });
  }
});

// GET /api/appointments-simple - Get all appointments (for testing)
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: appointments,
      count: appointments.length,
      message: 'Appointments retrieved successfully (stored in memory)'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch appointments'
    });
  }
});

// GET /api/appointments-simple/:id - Get appointment by ID
router.get('/:id', (req, res) => {
  try {
    const appointmentId = parseInt(req.params.id);
    const appointment = appointments.find(a => a.id === appointmentId);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch appointment'
    });
  }
});

// DELETE /api/appointments-simple/clear - Clear all appointments (for testing)
router.delete('/clear', (req, res) => {
  try {
    const count = appointments.length;
    appointments = [];
    appointmentIdCounter = 1;
    
    res.json({
      success: true,
      message: `Cleared ${count} appointments from memory`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to clear appointments'
    });
  }
});

module.exports = router;