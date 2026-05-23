const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { executeQuery, getConnection } = require('../config/database');

class PaymentService {
  constructor() {
    this.isConfigured = !!process.env.STRIPE_SECRET_KEY;
    if (!this.isConfigured) {
      console.warn('⚠️  Payment service not configured. Set STRIPE_SECRET_KEY environment variable.');
    } else {
      console.log('✅ Payment service configured successfully');
    }
  }

  // Create a payment intent for an invoice
  async createPaymentIntent(invoiceId, options = {}) {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    try {
      // Get invoice details
      const invoiceQuery = `
        SELECT i.*, 
          CONCAT(c.first_name, ' ', c.last_name) as customer_name,
          c.email as customer_email
        FROM invoices i
        LEFT JOIN customers c ON i.customer_id = c.id
        WHERE i.id = ?
      `;

      const invoiceResult = await executeQuery(invoiceQuery, [invoiceId]);
      if (!invoiceResult.success || invoiceResult.data.length === 0) {
        return { success: false, error: 'Invoice not found' };
      }

      const invoice = invoiceResult.data[0];
      
      // Calculate amount in cents (Stripe requires cents)
      const amountInCents = Math.round(parseFloat(invoice.balance_due) * 100);

      if (amountInCents <= 0) {
        return { success: false, error: 'Invoice has no balance due' };
      }

      // Create payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: options.currency || 'usd',
        customer_email: invoice.customer_email,
        description: `Payment for Invoice ${invoice.invoice_number}`,
        metadata: {
          invoice_id: invoiceId.toString(),
          invoice_number: invoice.invoice_number,
          customer_name: invoice.customer_name
        },
        automatic_payment_methods: {
          enabled: true
        }
      });

      return {
        success: true,
        data: {
          client_secret: paymentIntent.client_secret,
          payment_intent_id: paymentIntent.id,
          amount: amountInCents,
          currency: paymentIntent.currency
        }
      };
    } catch (error) {
      console.error('Create payment intent error:', error);
      return { success: false, error: error.message };
    }
  }

  // Confirm a payment and update invoice
  async confirmPayment(paymentIntentId, userId) {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    const connection = await getConnection();

    try {
      await connection.beginTransaction();

      // Retrieve payment intent from Stripe
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

      if (paymentIntent.status !== 'succeeded') {
        await connection.rollback();
        return { success: false, error: 'Payment not completed' };
      }

      const invoiceId = paymentIntent.metadata.invoice_id;
      const amountPaid = paymentIntent.amount / 100; // Convert from cents

      // Get current invoice data
      const invoiceResult = await connection.execute(
        'SELECT * FROM invoices WHERE id = ?',
        [invoiceId]
      );

      if (invoiceResult[0].length === 0) {
        await connection.rollback();
        return { success: false, error: 'Invoice not found' };
      }

      const invoice = invoiceResult[0][0];

      // Insert payment record
      const paymentQuery = `
        INSERT INTO payments (
          invoice_id, payment_method, amount, payment_date, 
          reference_number, notes, processed_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      const paymentValues = [
        invoiceId,
        'credit_card',
        amountPaid,
        new Date().toISOString().split('T')[0], // Current date
        paymentIntentId,
        `Stripe payment - ${paymentIntent.payment_method_types.join(', ')}`,
        userId
      ];

      await connection.execute(paymentQuery, paymentValues);

      // Update invoice totals
      const newAmountPaid = parseFloat(invoice.amount_paid) + amountPaid;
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

      return {
        success: true,
        data: {
          payment_intent_id: paymentIntentId,
          amount_paid: amountPaid,
          new_balance: newBalanceDue,
          invoice_status: newStatus
        }
      };
    } catch (error) {
      await connection.rollback();
      console.error('Confirm payment error:', error);
      return { success: false, error: error.message };
    } finally {
      connection.release();
    }
  }

  // Create a customer in Stripe
  async createCustomer(customerData) {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    try {
      const customer = await stripe.customers.create({
        name: `${customerData.first_name} ${customerData.last_name}`,
        email: customerData.email,
        phone: customerData.phone,
        address: customerData.address ? {
          line1: customerData.address,
          city: customerData.city,
          state: customerData.state,
          postal_code: customerData.zip_code
        } : undefined,
        metadata: {
          customer_id: customerData.id.toString()
        }
      });

      return {
        success: true,
        data: {
          stripe_customer_id: customer.id
        }
      };
    } catch (error) {
      console.error('Create Stripe customer error:', error);
      return { success: false, error: error.message };
    }
  }

  // Get payment methods for a customer
  async getPaymentMethods(stripeCustomerId) {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    try {
      const paymentMethods = await stripe.paymentMethods.list({
        customer: stripeCustomerId,
        type: 'card'
      });

      return {
        success: true,
        data: paymentMethods.data.map(pm => ({
          id: pm.id,
          type: pm.type,
          card: pm.card ? {
            brand: pm.card.brand,
            last4: pm.card.last4,
            exp_month: pm.card.exp_month,
            exp_year: pm.card.exp_year
          } : null
        }))
      };
    } catch (error) {
      console.error('Get payment methods error:', error);
      return { success: false, error: error.message };
    }
  }

  // Create a setup intent for saving payment methods
  async createSetupIntent(stripeCustomerId) {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    try {
      const setupIntent = await stripe.setupIntents.create({
        customer: stripeCustomerId,
        payment_method_types: ['card'],
        usage: 'off_session'
      });

      return {
        success: true,
        data: {
          client_secret: setupIntent.client_secret,
          setup_intent_id: setupIntent.id
        }
      };
    } catch (error) {
      console.error('Create setup intent error:', error);
      return { success: false, error: error.message };
    }
  }

  // Process a refund
  async processRefund(paymentIntentId, amount = null, reason = 'requested_by_customer') {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    try {
      const refundData = {
        payment_intent: paymentIntentId,
        reason
      };

      if (amount) {
        refundData.amount = Math.round(amount * 100); // Convert to cents
      }

      const refund = await stripe.refunds.create(refundData);

      return {
        success: true,
        data: {
          refund_id: refund.id,
          amount: refund.amount / 100, // Convert back to dollars
          status: refund.status,
          reason: refund.reason
        }
      };
    } catch (error) {
      console.error('Process refund error:', error);
      return { success: false, error: error.message };
    }
  }

  // Get payment history for an invoice
  async getPaymentHistory(invoiceId) {
    try {
      const query = `
        SELECT p.*, u.name as processed_by_name
        FROM payments p
        LEFT JOIN users u ON p.processed_by = u.id
        WHERE p.invoice_id = ?
        ORDER BY p.payment_date DESC
      `;

      const result = await executeQuery(query, [invoiceId]);
      
      if (!result.success) {
        return { success: false, error: 'Failed to fetch payment history' };
      }

      return {
        success: true,
        data: result.data
      };
    } catch (error) {
      console.error('Get payment history error:', error);
      return { success: false, error: error.message };
    }
  }

  // Webhook handler for Stripe events
  async handleWebhook(event) {
    if (!this.isConfigured) {
      return { success: false, error: 'Payment service not configured' };
    }

    try {
      switch (event.type) {
        case 'payment_intent.succeeded':
          return await this.handlePaymentSucceeded(event.data.object);
        
        case 'payment_intent.payment_failed':
          return await this.handlePaymentFailed(event.data.object);
        
        case 'invoice.payment_succeeded':
          return await this.handleInvoicePaymentSucceeded(event.data.object);
        
        default:
          console.log(`Unhandled event type: ${event.type}`);
          return { success: true, message: 'Event ignored' };
      }
    } catch (error) {
      console.error('Webhook handler error:', error);
      return { success: false, error: error.message };
    }
  }

  async handlePaymentSucceeded(paymentIntent) {
    console.log('Payment succeeded:', paymentIntent.id);
    // Additional logic for successful payments
    return { success: true };
  }

  async handlePaymentFailed(paymentIntent) {
    console.log('Payment failed:', paymentIntent.id);
    // Additional logic for failed payments
    return { success: true };
  }

  async handleInvoicePaymentSucceeded(invoice) {
    console.log('Invoice payment succeeded:', invoice.id);
    // Additional logic for invoice payments
    return { success: true };
  }

  // Validate webhook signature
  validateWebhookSignature(payload, signature) {
    if (!this.isConfigured || !process.env.STRIPE_WEBHOOK_SECRET) {
      return null;
    }

    try {
      return stripe.webhooks.constructEvent(
        payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (error) {
      console.error('Webhook signature validation failed:', error.message);
      return null;
    }
  }
}

// Create singleton instance
const paymentService = new PaymentService();

module.exports = paymentService;