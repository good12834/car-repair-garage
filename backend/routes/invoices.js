const express = require('express');
const router = express.Router();
const { executeQuery, getConnection } = require('../config/database');
const { authenticateToken, requireStaff, authorizeCustomerAccess } = require('../middleware/auth');
const { validateInvoice, validatePayment, validatePagination, validateSearch } = require('../middleware/validation');

// GET /api/invoices - Get all invoices (staff only)
router.get('/', authenticateToken, requireStaff, validatePagination, validateSearch, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', status, customer_id } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT i.*, 
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        wo.work_order_number
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      LEFT JOIN work_orders wo ON i.work_order_id = wo.id
    `;
    
    let countQuery = `
      SELECT COUNT(*) as total 
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      LEFT JOIN work_orders wo ON i.work_order_id = wo.id
    `;
    
    let conditions = [];
    let queryParams = [];

    // Add search functionality
    if (search) {
      conditions.push(`(
        i.invoice_number LIKE ? OR 
        CONCAT(c.first_name, ' ', c.last_name) LIKE ? OR 
        c.email LIKE ? OR
        wo.work_order_number LIKE ?
      )`);
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }

    // Filter by status
    if (status) {
      conditions.push('i.status = ?');
      queryParams.push(status);
    }

    // Filter by customer
    if (customer_id) {
      conditions.push('i.customer_id = ?');
      queryParams.push(customer_id);
    }

    // Add conditions to queries
    if (conditions.length > 0) {
      const whereClause = ' WHERE ' + conditions.join(' AND ');
      query += whereClause;
      countQuery += whereClause;
    }

    // Add ordering and pagination
    query += ' ORDER BY i.created_at DESC LIMIT ? OFFSET ?';
    queryParams.push(parseInt(limit), offset);

    // Execute queries
    const [invoicesResult, countResult] = await Promise.all([
      executeQuery(query, queryParams),
      executeQuery(countQuery, queryParams.slice(0, -2)) // Remove limit and offset for count
    ]);

    if (!invoicesResult.success || !countResult.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch invoices'
      });
    }

    const total = countResult.data[0].total;
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: invoicesResult.data,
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
    console.error('Get invoices error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch invoices'
    });
  }
});

// GET /api/invoices/:id - Get invoice by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const invoiceId = req.params.id;

    const query = `
      SELECT i.*,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        c.address as customer_address,
        c.city as customer_city,
        c.state as customer_state,
        c.zip_code as customer_zip,
        wo.work_order_number,
        wo.diagnosis,
        wo.work_performed,
        v.make as vehicle_make,
        v.model as vehicle_model,
        v.year as vehicle_year,
        v.license_plate
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      LEFT JOIN work_orders wo ON i.work_order_id = wo.id
      LEFT JOIN vehicles v ON wo.vehicle_id = v.id
      WHERE i.id = ?
    `;

    const result = await executeQuery(query, [invoiceId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch invoice'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Invoice not found'
      });
    }

    const invoice = result.data[0];

    // Check authorization for customers
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);

      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== invoice.customer_id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }
    }

    // Get invoice line items (services and parts) - handle failures gracefully
    try {
      const [servicesResult, partsResult, paymentsResult] = await Promise.all([
        executeQuery(`
          SELECT wos.*, s.name as service_name, s.description as service_description
          FROM work_order_services wos
          LEFT JOIN services s ON wos.service_id = s.id
          WHERE wos.work_order_id = ?
        `, [invoice.work_order_id]),
        executeQuery(`
          SELECT wop.*, p.name as part_name, p.part_number
          FROM work_order_parts wop
          LEFT JOIN parts p ON wop.part_id = p.id
          WHERE wop.work_order_id = ?
        `, [invoice.work_order_id]),
        executeQuery(`
          SELECT p.*, u.name as processed_by_name
          FROM payments p
          LEFT JOIN users u ON p.processed_by = u.id
          WHERE p.invoice_id = ?
          ORDER BY p.payment_date DESC
        `, [invoiceId])
      ]);

      invoice.services = servicesResult.success ? servicesResult.data : [];
      invoice.parts = partsResult.success ? partsResult.data : [];
      invoice.payments = paymentsResult.success ? paymentsResult.data : [];
    } catch (error) {
      console.error('Error fetching invoice details:', error);
      invoice.services = [];
      invoice.parts = [];
      invoice.payments = [];
    }

    res.json({
      success: true,
      data: invoice
    });
  } catch (error) {
    console.error('Get invoice error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch invoice'
    });
  }
});

// POST /api/invoices - Create new invoice (staff only)
router.post('/', authenticateToken, requireStaff, validateInvoice, async (req, res) => {
  const connection = await getConnection();
  
  try {
    await connection.beginTransaction();

    const {
      work_order_id,
      customer_id,
      invoice_date,
      due_date,
      subtotal,
      tax_rate = 0,
      discount_amount = 0,
      payment_terms,
      notes
    } = req.body;

    // Generate invoice number
    const invoiceNumberResult = await executeQuery(
      'SELECT COUNT(*) as count FROM invoices WHERE YEAR(created_at) = YEAR(CURRENT_DATE)'
    );
    const yearlyCount = invoiceNumberResult.data[0].count + 1;
    const currentYear = new Date().getFullYear();
    const invoice_number = `INV-${currentYear}-${yearlyCount.toString().padStart(4, '0')}`;

    // Calculate totals
    const tax_amount = (subtotal - discount_amount) * (tax_rate / 100);
    const total_amount = subtotal - discount_amount + tax_amount;

    const query = `
      INSERT INTO invoices (
        work_order_id, customer_id, invoice_number, invoice_date, due_date,
        subtotal, tax_rate, tax_amount, discount_amount, total_amount,
        balance_due, payment_terms, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      work_order_id || null,
      customer_id,
      invoice_number,
      invoice_date,
      due_date || null,
      subtotal,
      tax_rate,
      tax_amount,
      discount_amount,
      total_amount,
      total_amount, // balance_due initially equals total_amount
      payment_terms || null,
      notes || null
    ];

    const result = await connection.execute(query, values);

    await connection.commit();

    // Fetch the created invoice
    const newInvoice = await executeQuery(
      'SELECT * FROM invoices WHERE id = ?',
      [result[0].insertId]
    );

    res.status(201).json({
      success: true,
      data: newInvoice.data[0],
      message: 'Invoice created successfully'
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create invoice error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create invoice'
    });
  } finally {
    connection.release();
  }
});

// PUT /api/invoices/:id - Update invoice (staff only)
router.put('/:id', authenticateToken, requireStaff, async (req, res) => {
  try {
    const invoiceId = req.params.id;
    const {
      due_date,
      tax_rate,
      discount_amount,
      payment_terms,
      notes,
      status
    } = req.body;

    // Check if invoice exists
    const existingInvoice = await executeQuery('SELECT * FROM invoices WHERE id = ?', [invoiceId]);
    if (!existingInvoice.success || existingInvoice.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Invoice not found'
      });
    }

    const invoice = existingInvoice.data[0];

    // Recalculate totals if tax_rate or discount_amount changed
    let tax_amount = invoice.tax_amount;
    let total_amount = invoice.total_amount;
    let balance_due = invoice.balance_due;

    if (tax_rate !== undefined || discount_amount !== undefined) {
      const newTaxRate = tax_rate !== undefined ? tax_rate : invoice.tax_rate;
      const newDiscountAmount = discount_amount !== undefined ? discount_amount : invoice.discount_amount;
      
      tax_amount = (invoice.subtotal - newDiscountAmount) * (newTaxRate / 100);
      total_amount = invoice.subtotal - newDiscountAmount + tax_amount;
      balance_due = total_amount - invoice.amount_paid;
    }

    const query = `
      UPDATE invoices SET
        due_date = COALESCE(?, due_date),
        tax_rate = COALESCE(?, tax_rate),
        tax_amount = ?,
        discount_amount = COALESCE(?, discount_amount),
        total_amount = ?,
        balance_due = ?,
        payment_terms = COALESCE(?, payment_terms),
        notes = COALESCE(?, notes),
        status = COALESCE(?, status),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    const values = [
      due_date,
      tax_rate,
      tax_amount,
      discount_amount,
      total_amount,
      balance_due,
      payment_terms,
      notes,
      status,
      invoiceId
    ];

    const result = await executeQuery(query, values);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update invoice'
      });
    }

    // Fetch the updated invoice
    const updatedInvoice = await executeQuery(
      'SELECT * FROM invoices WHERE id = ?',
      [invoiceId]
    );

    res.json({
      success: true,
      data: updatedInvoice.data[0],
      message: 'Invoice updated successfully'
    });
  } catch (error) {
    console.error('Update invoice error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update invoice'
    });
  }
});

// POST /api/invoices/:id/payments - Add payment to invoice (staff only)
router.post('/:id/payments', authenticateToken, requireStaff, validatePayment, async (req, res) => {
  const connection = await getConnection();
  
  try {
    await connection.beginTransaction();

    const invoiceId = req.params.id;
    const {
      payment_method,
      amount,
      payment_date,
      reference_number,
      notes
    } = req.body;

    // Check if invoice exists
    const invoiceResult = await connection.execute(
      'SELECT * FROM invoices WHERE id = ?',
      [invoiceId]
    );

    if (invoiceResult[0].length === 0) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        error: 'Invoice not found'
      });
    }

    const invoice = invoiceResult[0][0];

    // Check if payment amount doesn't exceed balance due
    if (parseFloat(amount) > parseFloat(invoice.balance_due)) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        error: 'Payment amount exceeds balance due'
      });
    }

    // Insert payment record
    const paymentQuery = `
      INSERT INTO payments (
        invoice_id, payment_method, amount, payment_date, 
        reference_number, notes, processed_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const paymentValues = [
      invoiceId,
      payment_method,
      amount,
      payment_date,
      reference_number || null,
      notes || null,
      req.user.id
    ];

    const paymentResult = await connection.execute(paymentQuery, paymentValues);

    // Update invoice totals
    const newAmountPaid = parseFloat(invoice.amount_paid) + parseFloat(amount);
    const newBalanceDue = parseFloat(invoice.total_amount) - newAmountPaid;
    const newStatus = newBalanceDue <= 0 ? 'paid' : invoice.status;

    await connection.execute(`
      UPDATE invoices SET 
        amount_paid = ?, 
        balance_due = ?, 
        status = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [newAmountPaid, newBalanceDue, newStatus, invoiceId]);

    await connection.commit();

    // Fetch the created payment with user info
    const newPayment = await executeQuery(`
      SELECT p.*, u.name as processed_by_name
      FROM payments p
      LEFT JOIN users u ON p.processed_by = u.id
      WHERE p.id = ?
    `, [paymentResult[0].insertId]);

    res.status(201).json({
      success: true,
      data: newPayment.data[0],
      message: 'Payment recorded successfully'
    });
  } catch (error) {
    await connection.rollback();
    console.error('Add payment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to record payment'
    });
  } finally {
    connection.release();
  }
});

// GET /api/invoices/:id/pdf - Generate invoice PDF (placeholder)
router.get('/:id/pdf', authenticateToken, async (req, res) => {
  try {
    // This would integrate with a PDF generation library like puppeteer or jsPDF
    // For now, return a placeholder response
    res.json({
      success: true,
      message: 'PDF generation not implemented yet',
      data: {
        download_url: `/api/invoices/${req.params.id}/pdf`,
        invoice_id: req.params.id
      }
    });
  } catch (error) {
    console.error('Generate PDF error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate PDF'
    });
  }
});

// GET /api/invoices/customer/:customerId - Get invoices for a customer
router.get('/customer/:customerId', authenticateToken, async (req, res) => {
  try {
    const customerId = req.params.customerId;

    // Check if user has access to this customer data
    if (req.user.role === 'customer') {
      const customerQuery = 'SELECT id FROM customers WHERE user_id = ?';
      const customerResult = await executeQuery(customerQuery, [req.user.id]);

      if (!customerResult.success || customerResult.data.length === 0 ||
          customerResult.data[0].id !== parseInt(customerId)) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }
    }

    const query = `
      SELECT i.*,
        wo.work_order_number,
        wo.diagnosis,
        wo.work_performed,
        v.make as vehicle_make,
        v.model as vehicle_model,
        v.year as vehicle_year,
        v.license_plate
      FROM invoices i
      LEFT JOIN work_orders wo ON i.work_order_id = wo.id
      LEFT JOIN vehicles v ON wo.vehicle_id = v.id
      WHERE i.customer_id = ?
      ORDER BY i.created_at DESC
    `;

    const result = await executeQuery(query, [customerId]);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch customer invoices'
      });
    }

    // Get payments for each invoice
    const invoicesWithPayments = await Promise.all(
      result.data.map(async (invoice) => {
        const paymentsResult = await executeQuery(`
          SELECT p.*, u.name as processed_by_name
          FROM payments p
          LEFT JOIN users u ON p.processed_by = u.id
          WHERE p.invoice_id = ?
          ORDER BY p.payment_date DESC
        `, [invoice.id]);

        return {
          ...invoice,
          payments: paymentsResult.success ? paymentsResult.data : []
        };
      })
    );

    res.json({
      success: true,
      data: invoicesWithPayments
    });
  } catch (error) {
    console.error('Get customer invoices error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customer invoices'
    });
  }
});

// DELETE /api/invoices/:id - Delete invoice (admin only)
router.delete('/:id', authenticateToken, requireStaff, async (req, res) => {
  const connection = await getConnection();

  try {
    await connection.beginTransaction();

    const invoiceId = req.params.id;

    // Check if invoice exists
    const existingInvoice = await connection.execute(
      'SELECT * FROM invoices WHERE id = ?',
      [invoiceId]
    );

    if (existingInvoice[0].length === 0) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        error: 'Invoice not found'
      });
    }

    const invoice = existingInvoice[0][0];

    // Check if invoice has payments
    if (parseFloat(invoice.amount_paid) > 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        error: 'Cannot delete invoice with payments'
      });
    }

    // Delete the invoice (payments will be deleted by cascade)
    await connection.execute('DELETE FROM invoices WHERE id = ?', [invoiceId]);

    await connection.commit();

    res.json({
      success: true,
      message: 'Invoice deleted successfully'
    });
  } catch (error) {
    await connection.rollback();
    console.error('Delete invoice error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete invoice'
    });
  } finally {
    connection.release();
  }
});

module.exports = router;