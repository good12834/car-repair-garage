const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff } = require('../middleware/auth');

// GET /api/garage-reports - List garage reports with pagination, search, filters (staff only)
router.get('/', authenticateToken, requireStaff, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      status,
      start_date,
      end_date
    } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT
        gr.id,
        gr.appointment_id,
        gr.work_order_id,
        gr.status,
        gr.findings,
        gr.recommendations,
        gr.estimated_cost,
        gr.actual_cost,
        gr.created_at,
        gr.updated_at,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        v.vin,
        v.mileage,
        s.name as service_name,
        s.description as service_description,
        wo.work_order_number,
        wo.diagnosis,
        wo.work_performed,
        wo.total_labor_hours,
        wo.total_cost as work_order_total,
        wo.status as work_order_status,
        u.name as mechanic_name,
        u.email as mechanic_email,
        i.id as invoice_id,
        i.invoice_number,
        i.total_amount as invoice_total,
        i.status as invoice_status,
        i.payment_status as invoice_payment_status
      FROM garage_reports gr
      LEFT JOIN appointments a ON gr.appointment_id = a.id
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN work_orders wo ON gr.work_order_id = wo.id
      LEFT JOIN users u ON wo.assigned_technician_id = u.id
      LEFT JOIN invoices i ON wo.id = i.work_order_id
    `;

    let countQuery = `
      SELECT COUNT(*) as total
      FROM garage_reports gr
      LEFT JOIN appointments a ON gr.appointment_id = a.id
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN work_orders wo ON gr.work_order_id = wo.id
      LEFT JOIN users u ON wo.assigned_technician_id = u.id
    `;

    let conditions = [];
    let queryParams = [];

    // Filter by status
    if (status) {
      conditions.push('gr.status = ?');
      queryParams.push(status);
    }

    // Filter by date range
    if (start_date) {
      conditions.push('gr.created_at >= ?');
      queryParams.push(start_date);
    }

    if (end_date) {
      conditions.push('gr.created_at <= ?');
      queryParams.push(end_date + ' 23:59:59');
    }

    // Add search functionality
    if (search) {
      conditions.push(`(
        CONCAT(c.first_name, ' ', c.last_name) LIKE ? OR
        c.email LIKE ? OR
        c.phone LIKE ? OR
        CONCAT(v.year, ' ', v.make, ' ', v.model) LIKE ? OR
        v.license_plate LIKE ? OR
        v.vin LIKE ? OR
        s.name LIKE ? OR
        u.name LIKE ? OR
        gr.id LIKE ?
      )`);
      const searchTerm = `%${search}%`;
      queryParams.push(
        searchTerm, searchTerm, searchTerm,
        searchTerm, searchTerm, searchTerm,
        searchTerm, searchTerm, searchTerm
      );
    }

    // Add conditions to queries
    if (conditions.length > 0) {
      const whereClause = ' WHERE ' + conditions.join(' AND ');
      query += whereClause;
      countQuery += whereClause;
    }

    // Add ordering and pagination
    query += ' ORDER BY gr.created_at DESC LIMIT ? OFFSET ?';
    queryParams.push(parseInt(limit), offset);

    // Execute queries
    const [reportsResult, countResult] = await Promise.all([
      executeQuery(query, queryParams),
      executeQuery(countQuery, queryParams.slice(0, -(2 + (search ? 9 : 0) + (status ? 1 : 0) + (start_date ? 1 : 0) + (end_date ? 1 : 0))))
    ]);

    if (!reportsResult.success || !countResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch garage reports'
      });
    }

    const total = countResult.data[0].total;
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: reportsResult.data,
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
    console.error('Get garage reports error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch garage reports'
    });
  }
});

// GET /api/garage-reports/:id - Get single report by ID (authenticated)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const reportId = req.params.id;

    const query = `
      SELECT
        gr.id,
        gr.appointment_id,
        gr.work_order_id,
        gr.status,
        gr.findings,
        gr.recommendations,
        gr.estimated_cost,
        gr.actual_cost,
        gr.created_at,
        gr.updated_at,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        c.address as customer_address,
        c.city as customer_city,
        c.state as customer_state,
        c.zip_code as customer_zip,
        CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
        v.license_plate,
        v.vin,
        v.mileage,
        v.color as vehicle_color,
        s.name as service_name,
        s.description as service_description,
        s.base_price as service_price,
        s.estimated_duration,
        wo.work_order_number,
        wo.diagnosis,
        wo.work_performed,
        wo.total_labor_hours,
        wo.total_cost as work_order_total,
        wo.status as work_order_status,
        wo.created_at as work_order_created_at,
        wo.completed_at as work_order_completed_at,
        u.name as mechanic_name,
        u.email as mechanic_email,
        i.id as invoice_id,
        i.invoice_number,
        i.subtotal,
        i.tax_amount,
        i.discount_amount,
        i.total_amount as invoice_total,
        i.amount_paid,
        i.balance_due,
        i.status as invoice_status,
        i.payment_status as invoice_payment_status
      FROM garage_reports gr
      LEFT JOIN appointments a ON gr.appointment_id = a.id
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN vehicles v ON a.vehicle_id = v.id
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN work_orders wo ON gr.work_order_id = wo.id
      LEFT JOIN users u ON wo.assigned_technician_id = u.id
      LEFT JOIN invoices i ON wo.id = i.work_order_id
      WHERE gr.id = ?
    `;

    const result = await executeQuery(query, [reportId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch garage report'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Garage report not found'
      });
    }

    // For customer users, verify they own the related appointment
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);

      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== result.data[0].customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }
    }

    const report = result.data[0];

    // Fetch work order services/parts if work_order_id exists
    if (report.work_order_id) {
      const [servicesResult, partsResult] = await Promise.all([
        executeQuery(`
          SELECT wos.*, s.name as service_name, s.description as service_description
          FROM work_order_services wos
          LEFT JOIN services s ON wos.service_id = s.id
          WHERE wos.work_order_id = ?
          ORDER BY s.name
        `, [report.work_order_id]),
        executeQuery(`
          SELECT wop.*, p.name as part_name, p.part_number
          FROM work_order_parts wop
          LEFT JOIN parts p ON wop.part_id = p.id
          WHERE wop.work_order_id = ?
          ORDER BY p.name
        `, [report.work_order_id])
      ]);

      report.services = servicesResult.success ? servicesResult.data : [];
      report.parts = partsResult.success ? partsResult.data : [];
    } else {
      report.services = [];
      report.parts = [];
    }

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Get garage report error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch garage report'
    });
  }
});

// GET /api/garage-reports/stats - Get aggregate stats (staff only)
router.get('/stats', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { start_date, end_date } = req.query;

    const statsQueries = [
      // Total reports count
      executeQuery('SELECT COUNT(*) as total_reports FROM garage_reports'),

      // Reports by status
      executeQuery(`
        SELECT
          COUNT(*) as total,
          SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
          SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
          SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
          SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled
        FROM garage_reports
      `),

      // Average repair time (difference between work order creation and completion)
      executeQuery(`
        SELECT
          COALESCE(AVG(TIMESTAMPDIFF(HOUR, wo.created_at, wo.completed_at)), 0) as avg_repair_hours,
          COUNT(DISTINCT wo.id) as completed_work_orders
        FROM garage_reports gr
        LEFT JOIN work_orders wo ON gr.work_order_id = wo.id
        WHERE wo.status = 'completed' AND wo.completed_at IS NOT NULL
      `),

      // Total estimated and actual costs
      executeQuery(`
        SELECT
          COALESCE(SUM(gr.estimated_cost), 0) as total_estimated,
          COALESCE(SUM(gr.actual_cost), 0) as total_actual,
          COALESCE(AVG(gr.actual_cost), 0) as avg_cost
        FROM garage_reports gr
        WHERE gr.actual_cost IS NOT NULL
      `),

      // Revenue from linked invoices
      executeQuery(`
        SELECT
          COALESCE(SUM(i.total_amount), 0) as total_revenue,
          COALESCE(AVG(i.total_amount), 0) as avg_invoice_amount,
          COUNT(DISTINCT i.id) as total_invoices
        FROM garage_reports gr
        LEFT JOIN work_orders wo ON gr.work_order_id = wo.id
        LEFT JOIN invoices i ON wo.id = i.work_order_id
        WHERE i.status = 'paid'
      `)
    ];

    // Add date-filtered queries if date range provided
    let dateFilteredQueries = [];
    if (start_date && end_date) {
      dateFilteredQueries = [
        // Reports in period
        executeQuery(`
          SELECT COUNT(*) as reports_in_period
          FROM garage_reports
          WHERE created_at BETWEEN ? AND ?
        `, [start_date, end_date + ' 23:59:59']),

        // Revenue in period
        executeQuery(`
          SELECT COALESCE(SUM(i.total_amount), 0) as revenue_in_period
          FROM garage_reports gr
          LEFT JOIN work_orders wo ON gr.work_order_id = wo.id
          LEFT JOIN invoices i ON wo.id = i.work_order_id
          WHERE i.status = 'paid'
            AND gr.created_at BETWEEN ? AND ?
        `, [start_date, end_date + ' 23:59:59']),
      ];
    }

    const allQueries = [...statsQueries, ...dateFilteredQueries];
    const results = await Promise.all(allQueries);

    // Check if all queries succeeded
    const failedQuery = results.find(result => !result.success);
    if (failedQuery) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch garage report statistics'
      });
    }

    const stats = {
      totalReports: results[0].data[0].total_reports,
      byStatus: {
        total: results[1].data[0].total,
        pending: results[1].data[0].pending,
        in_progress: results[1].data[0].in_progress,
        completed: results[1].data[0].completed,
        cancelled: results[1].data[0].cancelled,
      },
      avgRepairHours: parseFloat(results[2].data[0].avg_repair_hours || 0),
      completedWorkOrders: results[2].data[0].completed_work_orders,
      costs: {
        totalEstimated: parseFloat(results[3].data[0].total_estimated),
        totalActual: parseFloat(results[3].data[0].total_actual),
        avgCost: parseFloat(results[3].data[0].avg_cost),
      },
      revenue: {
        totalRevenue: parseFloat(results[4].data[0].total_revenue),
        avgInvoiceAmount: parseFloat(results[4].data[0].avg_invoice_amount),
        totalInvoices: results[4].data[0].total_invoices,
      },
      profitMargin: parseFloat(results[3].data[0].total_actual) > 0
        ? ((parseFloat(results[4].data[0].total_revenue) - parseFloat(results[3].data[0].total_actual)) / parseFloat(results[3].data[0].total_actual) * 100)
        : 0
    };

    if (start_date && end_date && results[5] && results[6]) {
      stats.period = {
        start_date,
        end_date,
        reportsInPeriod: results[5].data[0].reports_in_period,
        revenueInPeriod: parseFloat(results[6].data[0].revenue_in_period),
      };
    }

    res.json({
      success: true,
      data: stats,
      meta: start_date && end_date ? { start_date, end_date } : {}
    });
  } catch (error) {
    console.error('Garage reports stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch garage report statistics'
    });
  }
});

module.exports = router;