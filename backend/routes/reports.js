const express = require('express');
const router = express.Router();
const { executeQuery } = require('../config/database');
const { authenticateToken, requireStaff } = require('../middleware/auth');

// GET /api/reports/revenue - Revenue report (staff only)
router.get('/revenue', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { 
      start_date, 
      end_date, 
      group_by = 'month', // day, week, month, year
      include_unpaid = false 
    } = req.query;

    // Validate date parameters
    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        error: 'start_date and end_date are required'
      });
    }

    let dateFormat, groupByClause;
    switch (group_by) {
      case 'day':
        dateFormat = '%Y-%m-%d';
        groupByClause = 'DATE(invoice_date)';
        break;
      case 'week':
        dateFormat = '%Y-%u';
        groupByClause = 'YEARWEEK(invoice_date)';
        break;
      case 'year':
        dateFormat = '%Y';
        groupByClause = 'YEAR(invoice_date)';
        break;
      default: // month
        dateFormat = '%Y-%m';
        groupByClause = 'YEAR(invoice_date), MONTH(invoice_date)';
    }

    const statusCondition = include_unpaid === 'true' ? 
      "status IN ('sent', 'paid', 'overdue')" : 
      "status = 'paid'";

    const query = `
      SELECT 
        DATE_FORMAT(invoice_date, ?) as period,
        COUNT(*) as invoice_count,
        SUM(subtotal) as subtotal,
        SUM(tax_amount) as tax_amount,
        SUM(discount_amount) as discount_amount,
        SUM(total_amount) as total_amount,
        SUM(amount_paid) as amount_paid,
        SUM(balance_due) as balance_due,
        AVG(total_amount) as average_invoice
      FROM invoices 
      WHERE invoice_date BETWEEN ? AND ? AND ${statusCondition}
      GROUP BY ${groupByClause}
      ORDER BY invoice_date ASC
    `;

    const result = await executeQuery(query, [dateFormat, start_date, end_date]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to generate revenue report'
      });
    }

    // Calculate totals
    const totals = result.data.reduce((acc, row) => ({
      invoice_count: acc.invoice_count + row.invoice_count,
      subtotal: acc.subtotal + parseFloat(row.subtotal),
      tax_amount: acc.tax_amount + parseFloat(row.tax_amount),
      discount_amount: acc.discount_amount + parseFloat(row.discount_amount),
      total_amount: acc.total_amount + parseFloat(row.total_amount),
      amount_paid: acc.amount_paid + parseFloat(row.amount_paid),
      balance_due: acc.balance_due + parseFloat(row.balance_due)
    }), {
      invoice_count: 0,
      subtotal: 0,
      tax_amount: 0,
      discount_amount: 0,
      total_amount: 0,
      amount_paid: 0,
      balance_due: 0
    });

    res.json({
      success: true,
      data: {
        periods: result.data,
        totals,
        summary: {
          average_invoice: totals.invoice_count > 0 ? totals.total_amount / totals.invoice_count : 0,
          collection_rate: totals.total_amount > 0 ? (totals.amount_paid / totals.total_amount) * 100 : 0
        }
      },
      meta: {
        start_date,
        end_date,
        group_by,
        include_unpaid: include_unpaid === 'true'
      }
    });
  } catch (error) {
    console.error('Revenue report error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate revenue report'
    });
  }
});

// GET /api/reports/services - Service performance report (staff only)
router.get('/services', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { start_date, end_date, limit = 50 } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        error: 'start_date and end_date are required'
      });
    }

    const query = `
      SELECT 
        s.id,
        s.name as service_name,
        sc.name as category_name,
        s.base_price,
        COUNT(DISTINCT a.id) as appointment_count,
        COUNT(DISTINCT wos.id) as completed_count,
        COALESCE(SUM(wos.total_price), 0) as total_revenue,
        COALESCE(AVG(wos.total_price), 0) as average_price,
        COALESCE(SUM(wos.total_price), 0) / NULLIF(COUNT(DISTINCT wos.id), 0) as revenue_per_service
      FROM services s
      LEFT JOIN service_categories sc ON s.category_id = sc.id
      LEFT JOIN appointments a ON s.id = a.service_id 
        AND a.appointment_date BETWEEN ? AND ?
      LEFT JOIN work_order_services wos ON s.id = wos.service_id
      LEFT JOIN work_orders wo ON wos.work_order_id = wo.id 
        AND wo.created_at BETWEEN ? AND ?
        AND wos.status = 'completed'
      WHERE s.is_active = TRUE
      GROUP BY s.id, s.name, sc.name, s.base_price
      ORDER BY total_revenue DESC, appointment_count DESC
      LIMIT ?
    `;

    const result = await executeQuery(query, [start_date, end_date, start_date, end_date, parseInt(limit)]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to generate service report'
      });
    }

    // Calculate summary statistics
    const summary = result.data.reduce((acc, row) => ({
      total_appointments: acc.total_appointments + row.appointment_count,
      total_completed: acc.total_completed + row.completed_count,
      total_revenue: acc.total_revenue + parseFloat(row.total_revenue),
      services_offered: acc.services_offered + (row.appointment_count > 0 ? 1 : 0)
    }), {
      total_appointments: 0,
      total_completed: 0,
      total_revenue: 0,
      services_offered: 0
    });

    res.json({
      success: true,
      data: {
        services: result.data,
        summary: {
          ...summary,
          completion_rate: summary.total_appointments > 0 ? 
            (summary.total_completed / summary.total_appointments) * 100 : 0,
          average_revenue_per_service: summary.services_offered > 0 ? 
            summary.total_revenue / summary.services_offered : 0
        }
      },
      meta: {
        start_date,
        end_date,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Service report error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate service report'
    });
  }
});

// GET /api/reports/customers - Customer report (staff only)
router.get('/customers', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { start_date, end_date, sort_by = 'revenue', limit = 50 } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        error: 'start_date and end_date are required'
      });
    }

    let orderBy;
    switch (sort_by) {
      case 'appointments':
        orderBy = 'appointment_count DESC';
        break;
      case 'recent':
        orderBy = 'last_appointment DESC';
        break;
      case 'name':
        orderBy = 'customer_name ASC';
        break;
      default: // revenue
        orderBy = 'total_spent DESC';
    }

    const query = `
      SELECT 
        c.id,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email,
        c.phone,
        c.created_at as customer_since,
        COUNT(DISTINCT a.id) as appointment_count,
        COUNT(DISTINCT v.id) as vehicle_count,
        COALESCE(SUM(i.total_amount), 0) as total_spent,
        COALESCE(SUM(i.amount_paid), 0) as total_paid,
        COALESCE(SUM(i.balance_due), 0) as outstanding_balance,
        MAX(a.appointment_date) as last_appointment,
        COALESCE(AVG(i.total_amount), 0) as average_invoice
      FROM customers c
      LEFT JOIN appointments a ON c.id = a.customer_id 
        AND a.appointment_date BETWEEN ? AND ?
      LEFT JOIN vehicles v ON c.id = v.customer_id
      LEFT JOIN invoices i ON c.id = i.customer_id 
        AND i.invoice_date BETWEEN ? AND ?
      GROUP BY c.id, c.first_name, c.last_name, c.email, c.phone, c.created_at
      HAVING appointment_count > 0 OR total_spent > 0
      ORDER BY ${orderBy}
      LIMIT ?
    `;

    const result = await executeQuery(query, [start_date, end_date, start_date, end_date, parseInt(limit)]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to generate customer report'
      });
    }

    // Calculate summary statistics
    const summary = result.data.reduce((acc, row) => ({
      total_customers: acc.total_customers + 1,
      total_appointments: acc.total_appointments + row.appointment_count,
      total_vehicles: acc.total_vehicles + row.vehicle_count,
      total_revenue: acc.total_revenue + parseFloat(row.total_spent),
      total_outstanding: acc.total_outstanding + parseFloat(row.outstanding_balance)
    }), {
      total_customers: 0,
      total_appointments: 0,
      total_vehicles: 0,
      total_revenue: 0,
      total_outstanding: 0
    });

    res.json({
      success: true,
      data: {
        customers: result.data,
        summary: {
          ...summary,
          average_revenue_per_customer: summary.total_customers > 0 ? 
            summary.total_revenue / summary.total_customers : 0,
          average_appointments_per_customer: summary.total_customers > 0 ? 
            summary.total_appointments / summary.total_customers : 0
        }
      },
      meta: {
        start_date,
        end_date,
        sort_by,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Customer report error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate customer report'
    });
  }
});

// GET /api/reports/appointments - Appointment report (staff only)
router.get('/appointments', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { 
      start_date, 
      end_date, 
      status, 
      technician_id,
      group_by = 'day' 
    } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        error: 'start_date and end_date are required'
      });
    }

    let dateFormat, groupByClause;
    switch (group_by) {
      case 'week':
        dateFormat = '%Y-%u';
        groupByClause = 'YEARWEEK(appointment_date)';
        break;
      case 'month':
        dateFormat = '%Y-%m';
        groupByClause = 'YEAR(appointment_date), MONTH(appointment_date)';
        break;
      default: // day
        dateFormat = '%Y-%m-%d';
        groupByClause = 'DATE(appointment_date)';
    }

    let whereConditions = ['a.appointment_date BETWEEN ? AND ?'];
    let queryParams = [dateFormat, start_date, end_date];

    if (status) {
      whereConditions.push('a.status = ?');
      queryParams.push(status);
    }

    if (technician_id) {
      whereConditions.push('a.assigned_technician_id = ?');
      queryParams.push(technician_id);
    }

    const query = `
      SELECT 
        DATE_FORMAT(a.appointment_date, ?) as period,
        COUNT(*) as total_appointments,
        SUM(CASE WHEN a.status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN a.status = 'confirmed' THEN 1 ELSE 0 END) as confirmed,
        SUM(CASE WHEN a.status = 'completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN a.status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        SUM(CASE WHEN a.status = 'no_show' THEN 1 ELSE 0 END) as no_show,
        COUNT(DISTINCT a.customer_id) as unique_customers,
        COUNT(DISTINCT a.assigned_technician_id) as technicians_used
      FROM appointments a
      WHERE ${whereConditions.join(' AND ')}
      GROUP BY ${groupByClause}
      ORDER BY a.appointment_date ASC
    `;

    const result = await executeQuery(query, queryParams);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to generate appointment report'
      });
    }

    // Calculate totals and rates
    const totals = result.data.reduce((acc, row) => ({
      total_appointments: acc.total_appointments + row.total_appointments,
      pending: acc.pending + row.pending,
      confirmed: acc.confirmed + row.confirmed,
      completed: acc.completed + row.completed,
      cancelled: acc.cancelled + row.cancelled,
      no_show: acc.no_show + row.no_show,
      unique_customers: Math.max(acc.unique_customers, row.unique_customers)
    }), {
      total_appointments: 0,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
      no_show: 0,
      unique_customers: 0
    });

    const rates = {
      completion_rate: totals.total_appointments > 0 ? 
        (totals.completed / totals.total_appointments) * 100 : 0,
      cancellation_rate: totals.total_appointments > 0 ? 
        (totals.cancelled / totals.total_appointments) * 100 : 0,
      no_show_rate: totals.total_appointments > 0 ? 
        (totals.no_show / totals.total_appointments) * 100 : 0
    };

    res.json({
      success: true,
      data: {
        periods: result.data,
        totals,
        rates
      },
      meta: {
        start_date,
        end_date,
        status,
        technician_id,
        group_by
      }
    });
  } catch (error) {
    console.error('Appointment report error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate appointment report'
    });
  }
});

// GET /api/reports/technician-performance - Technician performance report (staff only)
router.get('/technician-performance', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { start_date, end_date } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        error: 'start_date and end_date are required'
      });
    }

    const query = `
      SELECT 
        u.id as technician_id,
        u.name as technician_name,
        COUNT(DISTINCT a.id) as appointments_assigned,
        SUM(CASE WHEN a.status = 'completed' THEN 1 ELSE 0 END) as appointments_completed,
        COUNT(DISTINCT wo.id) as work_orders_assigned,
        SUM(CASE WHEN wo.status = 'completed' THEN 1 ELSE 0 END) as work_orders_completed,
        COALESCE(SUM(wo.total_labor_hours), 0) as total_labor_hours,
        COALESCE(SUM(wo.total_cost), 0) as total_work_value,
        COALESCE(AVG(wo.total_labor_hours), 0) as avg_hours_per_job,
        COALESCE(AVG(wo.total_cost), 0) as avg_job_value
      FROM users u
      LEFT JOIN appointments a ON u.id = a.assigned_technician_id 
        AND a.appointment_date BETWEEN ? AND ?
      LEFT JOIN work_orders wo ON u.id = wo.assigned_technician_id 
        AND wo.created_at BETWEEN ? AND ?
      WHERE u.role IN ('employee', 'admin')
      GROUP BY u.id, u.name
      HAVING appointments_assigned > 0 OR work_orders_assigned > 0
      ORDER BY total_work_value DESC, appointments_completed DESC
    `;

    const result = await executeQuery(query, [start_date, end_date, start_date, end_date]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to generate technician performance report'
      });
    }

    // Calculate performance metrics
    const performanceData = result.data.map(tech => ({
      ...tech,
      appointment_completion_rate: tech.appointments_assigned > 0 ? 
        (tech.appointments_completed / tech.appointments_assigned) * 100 : 0,
      work_order_completion_rate: tech.work_orders_assigned > 0 ? 
        (tech.work_orders_completed / tech.work_orders_assigned) * 100 : 0,
      efficiency_score: tech.total_labor_hours > 0 ? 
        tech.total_work_value / tech.total_labor_hours : 0
    }));

    res.json({
      success: true,
      data: performanceData,
      meta: {
        start_date,
        end_date
      }
    });
  } catch (error) {
    console.error('Technician performance report error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate technician performance report'
    });
  }
});

module.exports = router;