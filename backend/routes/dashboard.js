
const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff } = require('../middleware/auth');

// GET /api/dashboard/stats - Get dashboard statistics (staff only)
router.get('/stats', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { period = '30' } = req.query; // days
    const periodDays = parseInt(period);

    // Get basic counts
    const statsQueries = [
      // Total customers
      executeQuery('SELECT COUNT(*) as total_customers FROM customers'),
      
      // Total vehicles
      executeQuery('SELECT COUNT(*) as total_vehicles FROM vehicles'),
      
      // Total appointments this period
      executeQuery(`
        SELECT COUNT(*) as total_appointments 
        FROM appointments 
        WHERE appointment_date >= DATE_SUB(CURRENT_DATE, INTERVAL ? DAY)
      `, [periodDays]),
      
      // Pending appointments
      executeQuery(`
        SELECT COUNT(*) as pending_appointments 
        FROM appointments 
        WHERE status = 'pending' AND appointment_date >= CURRENT_DATE
      `),
      
      // Confirmed appointments today
      executeQuery(`
        SELECT COUNT(*) as todays_appointments 
        FROM appointments 
        WHERE status = 'confirmed' AND appointment_date = CURRENT_DATE
      `),
      
      // Total revenue this period
      executeQuery(`
        SELECT COALESCE(SUM(total_amount), 0) as total_revenue 
        FROM invoices 
        WHERE status = 'paid' AND invoice_date >= DATE_SUB(CURRENT_DATE, INTERVAL ? DAY)
      `, [periodDays]),
      
      // Outstanding invoices
      executeQuery(`
        SELECT COUNT(*) as outstanding_invoices, COALESCE(SUM(balance_due), 0) as outstanding_amount
        FROM invoices 
        WHERE status IN ('sent', 'overdue') AND balance_due > 0
      `),
      
      // Work orders in progress
      executeQuery(`
        SELECT COUNT(*) as active_work_orders 
        FROM work_orders 
        WHERE status IN ('created', 'in_progress', 'waiting_parts', 'waiting_approval')
      `)
    ];

    const results = await Promise.all(statsQueries);

    // Check if all queries succeeded
    const failedQuery = results.find(result => !result.success);
    if (failedQuery) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch dashboard statistics'
      });
    }

    const stats = {
      customers: {
        total: results[0].data[0].total_customers
      },
      vehicles: {
        total: results[1].data[0].total_vehicles
      },
      appointments: {
        total_period: results[2].data[0].total_appointments,
        pending: results[3].data[0].pending_appointments,
        today: results[4].data[0].todays_appointments
      },
      revenue: {
        total_period: parseFloat(results[5].data[0].total_revenue),
        period_days: periodDays
      },
      invoices: {
        outstanding_count: results[6].data[0].outstanding_invoices,
        outstanding_amount: parseFloat(results[6].data[0].outstanding_amount)
      },
      work_orders: {
        active: results[7].data[0].active_work_orders
      }
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics'
    });
  }
});

// GET /api/dashboard/recent-activity - Get recent activity (staff only)
router.get('/recent-activity', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const activitiesQueries = [
      // Recent appointments
      executeQuery(`
        SELECT 'appointment' as type, a.id, a.appointment_date as date, a.status,
          CONCAT(c.first_name, ' ', c.last_name) as customer_name,
          CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
          s.name as service_name
        FROM appointments a
        LEFT JOIN customers c ON a.customer_id = c.id
        LEFT JOIN vehicles v ON a.vehicle_id = v.id
        LEFT JOIN services s ON a.service_id = s.id
        ORDER BY a.created_at DESC
        LIMIT ?
      `, [Math.ceil(limit / 3)]),
      
      // Recent invoices
      executeQuery(`
        SELECT 'invoice' as type, i.id, i.invoice_date as date, i.status,
          CONCAT(c.first_name, ' ', c.last_name) as customer_name,
          i.total_amount, i.invoice_number
        FROM invoices i
        LEFT JOIN customers c ON i.customer_id = c.id
        ORDER BY i.created_at DESC
        LIMIT ?
      `, [Math.ceil(limit / 3)]),
      
      // Recent work orders
      executeQuery(`
        SELECT 'work_order' as type, wo.id, wo.created_at as date, wo.status,
          CONCAT(c.first_name, ' ', c.last_name) as customer_name,
          wo.work_order_number, wo.total_cost
        FROM work_orders wo
        LEFT JOIN customers c ON wo.customer_id = c.id
        ORDER BY wo.created_at DESC
        LIMIT ?
      `, [Math.ceil(limit / 3)])
    ];

    const results = await Promise.all(activitiesQueries);

    // Check if all queries succeeded
    const failedQuery = results.find(result => !result.success);
    if (failedQuery) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch recent activity'
      });
    }

    // Combine and sort all activities
    const allActivities = [
      ...results[0].data,
      ...results[1].data,
      ...results[2].data
    ];

    // Sort by date descending and limit
    const sortedActivities = allActivities
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, parseInt(limit));

    res.json({
      success: true,
      data: sortedActivities
    });
  } catch (error) {
    console.error('Recent activity error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch recent activity'
    });
  }
});

// GET /api/dashboard/revenue-chart - Get revenue chart data (staff only)
router.get('/revenue-chart', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { period = '30', interval = 'daily' } = req.query;
    const periodDays = parseInt(period);

    let dateFormat, groupBy;
    switch (interval) {
      case 'weekly':
        dateFormat = '%Y-%u'; // Year-Week
        groupBy = 'YEARWEEK(invoice_date)';
        break;
      case 'monthly':
        dateFormat = '%Y-%m'; // Year-Month
        groupBy = 'YEAR(invoice_date), MONTH(invoice_date)';
        break;
      default: // daily
        dateFormat = '%Y-%m-%d'; // Year-Month-Day
        groupBy = 'DATE(invoice_date)';
    }

    const query = `
      SELECT 
        DATE_FORMAT(invoice_date, ?) as period,
        COUNT(*) as invoice_count,
        COALESCE(SUM(total_amount), 0) as total_revenue,
        COALESCE(SUM(amount_paid), 0) as paid_revenue
      FROM invoices 
      WHERE invoice_date >= DATE_SUB(CURRENT_DATE, INTERVAL ? DAY)
      GROUP BY ${groupBy}
      ORDER BY invoice_date ASC
    `;

    const result = await executeQuery(query, [dateFormat, periodDays]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch revenue chart data'
      });
    }

    res.json({
      success: true,
      data: result.data,
      meta: {
        period: periodDays,
        interval
      }
    });
  } catch (error) {
    console.error('Revenue chart error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch revenue chart data'
    });
  }
});

// GET /api/dashboard/appointment-chart - Get appointment chart data (staff only)
router.get('/appointment-chart', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const periodDays = parseInt(period);

    const query = `
      SELECT 
        DATE(appointment_date) as date,
        status,
        COUNT(*) as count
      FROM appointments 
      WHERE appointment_date >= DATE_SUB(CURRENT_DATE, INTERVAL ? DAY)
      GROUP BY DATE(appointment_date), status
      ORDER BY appointment_date ASC
    `;

    const result = await executeQuery(query, [periodDays]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch appointment chart data'
      });
    }

    // Transform data for chart consumption
    const chartData = {};
    result.data.forEach(row => {
      if (!chartData[row.date]) {
        chartData[row.date] = {
          date: row.date,
          pending: 0,
          confirmed: 0,
          completed: 0,
          cancelled: 0,
          no_show: 0,
          in_progress: 0
        };
      }
      chartData[row.date][row.status] = row.count;
    });

    res.json({
      success: true,
      data: Object.values(chartData),
      meta: {
        period: periodDays
      }
    });
  } catch (error) {
    console.error('Appointment chart error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch appointment chart data'
    });
  }
});

// GET /api/dashboard/service-popularity - Get service popularity data (staff only)
router.get('/service-popularity', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { period = '30', limit = 10 } = req.query;
    const periodDays = parseInt(period);

    const query = `
      SELECT 
        s.name as service_name,
        s.base_price,
        COUNT(a.id) as appointment_count,
        COALESCE(SUM(wos.total_price), 0) as total_revenue
      FROM services s
      LEFT JOIN appointments a ON s.id = a.service_id 
        AND a.appointment_date >= DATE_SUB(CURRENT_DATE, INTERVAL ? DAY)
      LEFT JOIN work_order_services wos ON s.id = wos.service_id
      LEFT JOIN work_orders wo ON wos.work_order_id = wo.id 
        AND wo.created_at >= DATE_SUB(CURRENT_DATE, INTERVAL ? DAY)
      WHERE s.is_active = TRUE
      GROUP BY s.id, s.name, s.base_price
      HAVING appointment_count > 0
      ORDER BY appointment_count DESC, total_revenue DESC
      LIMIT ?
    `;

    const result = await executeQuery(query, [periodDays, periodDays, parseInt(limit)]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch service popularity data'
      });
    }

    res.json({
      success: true,
      data: result.data,
      meta: {
        period: periodDays,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Service popularity error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch service popularity data'
    });
  }
});

// GET /api/dashboard/upcoming-appointments - Get upcoming appointments (staff only)
router.get('/upcoming-appointments', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { days = 7, limit = 20 } = req.query;

    const query = `
      SELECT
        a.id, a.appointment_date, a.appointment_time, a.status,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.phone as customer_phone,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        s.name as service_name,
        s.estimated_duration,
        u.name as technician_name
      FROM appointments a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.assigned_technician_id = u.id
      WHERE a.appointment_date BETWEEN CURRENT_DATE AND DATE_ADD(CURRENT_DATE, INTERVAL ? DAY)
        AND a.status IN ('pending', 'confirmed')
      ORDER BY a.appointment_date ASC, a.appointment_time ASC
      LIMIT ?
    `;

    const result = await executeQuery(query, [parseInt(days), parseInt(limit)]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch upcoming appointments'
      });
    }

    res.json({
      success: true,
      data: result.data,
      meta: {
        days: parseInt(days),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Upcoming appointments error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch upcoming appointments'
    });
  }
});

// GET /api/dashboard/overdue-invoices - Get overdue invoices (staff only)
router.get('/overdue-invoices', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const query = `
      SELECT
        i.id, i.invoice_number, i.invoice_date, i.due_date, i.total_amount, i.balance_due,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        DATEDIFF(CURRENT_DATE, i.due_date) as days_overdue
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      WHERE i.status IN ('sent', 'overdue')
        AND i.due_date < CURRENT_DATE
        AND i.balance_due > 0
      ORDER BY i.due_date ASC
      LIMIT ?
    `;

    const result = await executeQuery(query, [parseInt(limit)]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch overdue invoices'
      });
    }

    res.json({
      success: true,
      data: result.data,
      meta: {
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Overdue invoices error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch overdue invoices'
    });
  }
});

module.exports = router;