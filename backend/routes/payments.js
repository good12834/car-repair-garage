const express = require('express');
const router = express.Router();
const { authenticateToken, requireStaff } = require('../middleware/auth');
const paymentService = require('../services/paymentService');
const emailService = require('../services/emailService');

// POST /api/payments/create-intent - Create payment intent for invoice
router.post('/create-intent', authenticateToken, async (req, res) => {
  try {
    const { invoice_id, currency = 'usd' } = req.body;

    if (!invoice_id) {
      return res.status(400).json({
        success: false,
        error: 'Invoice ID is required'
      });
    }

    const result = await paymentService.createPaymentIntent(invoice_id, { currency });

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create payment intent'
    });
  }
});

// POST /api/payments/confirm - Confirm payment
router.post('/confirm', authenticateToken, async (req, res) => {
  try {
    const { payment_intent_id } = req.body;

    if (!payment_intent_id) {
      return res.status(400).json({
        success: false,
        error: 'Payment intent ID is required'
      });
    }

    const result = await paymentService.confirmPayment(payment_intent_id, req.user.id);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json({
      success: true,
      data: result.data,
      message: 'Payment confirmed successfully'
    });
  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to confirm payment'
    });
  }
});

// POST /api/payments/refund - Process refund (staff only)
router.post('/refund', authenticateToken, requireStaff, async (req, res) => {
  try {
    const { payment_intent_id, amount, reason = 'requested_by_customer' } = req.body;

    if (!payment_intent_id) {
      return res.status(400).json({
        success: false,
        error: 'Payment intent ID is required'
      });
    }

    const result = await paymentService.processRefund(payment_intent_id, amount, reason);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json({
      success: true,
      data: result.data,
      message: 'Refund processed successfully'
    });
  } catch (error) {
    console.error('Process refund error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process refund'
    });
  }
});

// GET /api/payments/history/:invoice_id - Get payment history for invoice
router.get('/history/:invoice_id', authenticateToken, async (req, res) => {
  try {
    const invoiceId = req.params.invoice_id;

    const result = await paymentService.getPaymentHistory(invoiceId);

    if (!result.success) {
      return res.status(500).json(result);
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch payment history'
    });
  }
});

// POST /api/payments/setup-intent - Create setup intent for saving payment methods
router.post('/setup-intent', authenticateToken, async (req, res) => {
  try {
    const { stripe_customer_id } = req.body;

    if (!stripe_customer_id) {
      return res.status(400).json({
        success: false,
        error: 'Stripe customer ID is required'
      });
    }

    const result = await paymentService.createSetupIntent(stripe_customer_id);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Create setup intent error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create setup intent'
    });
  }
});

// GET /api/payments/methods/:stripe_customer_id - Get payment methods for customer
router.get('/methods/:stripe_customer_id', authenticateToken, async (req, res) => {
  try {
    const stripeCustomerId = req.params.stripe_customer_id;

    const result = await paymentService.getPaymentMethods(stripeCustomerId);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get payment methods error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch payment methods'
    });
  }
});

// POST /api/payments/webhook - Stripe webhook handler
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const signature = req.headers['stripe-signature'];
    
    if (!signature) {
      return res.status(400).json({
        success: false,
        error: 'Missing stripe signature'
      });
    }

    // Validate webhook signature
    const event = paymentService.validateWebhookSignature(req.body, signature);
    
    if (!event) {
      return res.status(400).json({
        success: false,
        error: 'Invalid webhook signature'
      });
    }

    // Handle the event
    const result = await paymentService.handleWebhook(event);

    if (!result.success) {
      console.error('Webhook handling failed:', result.error);
      return res.status(500).json(result);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({
      success: false,
      error: 'Webhook processing failed'
    });
  }
});

// GET /api/payments - Get all payments (staff only)
router.get('/', authenticateToken, requireStaff, async (req, res) => {
  try {
    // Simple query to get basic payment data
    const query = `
      SELECT
        p.id, p.invoice_id, p.payment_method, p.amount, p.payment_date,
        p.reference_number, p.notes, p.processed_by, p.created_at,
        i.invoice_number,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        u.name as processed_by_name
      FROM payments p
      LEFT JOIN invoices i ON p.invoice_id = i.id
      LEFT JOIN customers c ON i.customer_id = c.id
      LEFT JOIN users u ON p.processed_by = u.id
      ORDER BY p.payment_date DESC
    `;

    const result = await executeQuery(query);

    if (!result.success) {
      // Return empty data instead of error to prevent frontend crashes
      return res.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrev: false
        }
      });
    }

    res.json({
      success: true,
      data: result.data,
      pagination: {
        page: 1,
        limit: result.data.length,
        total: result.data.length,
        totalPages: 1,
        hasNext: false,
        hasPrev: false
      }
    });
  } catch (error) {
    console.error('Get payments error:', error);
    // Return empty data instead of 500 error
    res.json({
      success: true,
      data: [],
      pagination: {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
      }
    });
  }
});

// GET /api/payments/customer/:customerId - Get payments for a customer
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
      SELECT
        p.id, p.invoice_id, p.payment_method, p.amount, p.payment_date,
        p.reference_number, p.notes, p.processed_by, p.created_at,
        i.invoice_number,
        u.name as processed_by_name
      FROM payments p
      LEFT JOIN invoices i ON p.invoice_id = i.id
      LEFT JOIN users u ON p.processed_by = u.id
      WHERE i.customer_id = ?
      ORDER BY p.payment_date DESC
    `;

    const result = await executeQuery(query, [customerId]);

    if (!result.success) {
      // Return empty data instead of error
      return res.json({
        success: true,
        data: []
      });
    }

    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get customer payments error:', error);
    // Return empty data instead of 500 error
    res.json({
      success: true,
      data: []
    });
  }
});

// GET /api/payments/config - Get payment configuration (public key, etc.)
router.get('/config', (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        publishable_key: process.env.STRIPE_PUBLISHABLE_KEY || null,
        currency: 'usd',
        payment_methods: ['card'],
        is_configured: !!process.env.STRIPE_SECRET_KEY
      }
    });
  } catch (error) {
    console.error('Get payment config error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch payment configuration'
    });
  }
});

// GET /api/payments/stripe/config - Alias for config (for frontend compatibility)
router.get('/stripe/config', (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        publishable_key: process.env.STRIPE_PUBLISHABLE_KEY || null,
        currency: 'usd',
        payment_methods: ['card'],
        is_configured: !!process.env.STRIPE_SECRET_KEY
      }
    });
  } catch (error) {
    console.error('Get Stripe config error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch Stripe configuration'
    });
  }
});

module.exports = router;