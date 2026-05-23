const nodemailer = require('nodemailer');
const { executeQuery } = require('../config/database');

class EmailService {
  constructor() {
    this.transporter = null;
    this.isConfigured = false;
    this.initializeTransporter();
  }

  initializeTransporter() {
    try {
      // Check if email configuration is provided
      if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn('⚠️  Email service not configured. Set EMAIL_HOST, EMAIL_USER, and EMAIL_PASS environment variables.');
        return;
      }

      this.transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: parseInt(process.env.EMAIL_PORT) || 587,
        secure: process.env.EMAIL_PORT === '465', // true for 465, false for other ports
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        },
        tls: {
          rejectUnauthorized: false // Allow self-signed certificates
        }
      });

      this.isConfigured = true;
      console.log('✅ Email service configured successfully');
    } catch (error) {
      console.error('❌ Failed to configure email service:', error.message);
    }
  }

  async verifyConnection() {
    if (!this.isConfigured) {
      return false;
    }

    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      console.error('Email service verification failed:', error.message);
      return false;
    }
  }

  async sendEmail(to, subject, html, text = null) {
    if (!this.isConfigured) {
      console.warn('Email service not configured, skipping email send');
      return { success: false, error: 'Email service not configured' };
    }

    try {
      const mailOptions = {
        from: `"${process.env.BUSINESS_NAME || 'Car Repair Garage'}" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
        text: text || this.stripHtml(html)
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.messageId);
      
      return { 
        success: true, 
        messageId: info.messageId,
        response: info.response 
      };
    } catch (error) {
      console.error('Failed to send email:', error.message);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }

  stripHtml(html) {
    return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  }

  // Email Templates
  getAppointmentConfirmationTemplate(appointmentData) {
    const {
      customer_name,
      appointment_date,
      appointment_time,
      service_name,
      vehicle_info,
      business_name = 'Car Repair Garage',
      business_phone = '(555) 123-CARS',
      business_address = '123 Main Street, City, State 12345'
    } = appointmentData;

    return {
      subject: `Appointment Confirmation - ${business_name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Appointment Confirmation</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background-color: #f9fafb; }
            .appointment-details { background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
            .button { display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${business_name}</h1>
              <h2>Appointment Confirmation</h2>
            </div>
            <div class="content">
              <p>Dear ${customer_name},</p>
              <p>Your appointment has been confirmed! Here are the details:</p>
              
              <div class="appointment-details">
                <h3>Appointment Details</h3>
                <p><strong>Date:</strong> ${new Date(appointment_date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> ${appointment_time}</p>
                <p><strong>Service:</strong> ${service_name || 'Service consultation'}</p>
                <p><strong>Vehicle:</strong> ${vehicle_info}</p>
              </div>
              
              <p>Please arrive 10 minutes early for your appointment. If you need to reschedule or cancel, please contact us at least 24 hours in advance.</p>
              
              <p>If you have any questions, please don't hesitate to contact us.</p>
            </div>
            <div class="footer">
              <p><strong>${business_name}</strong></p>
              <p>${business_address}</p>
              <p>Phone: ${business_phone}</p>
            </div>
          </div>
        </body>
        </html>
      `
    };
  }

  getAppointmentReminderTemplate(appointmentData) {
    const {
      customer_name,
      appointment_date,
      appointment_time,
      service_name,
      vehicle_info,
      business_name = 'Car Repair Garage',
      business_phone = '(555) 123-CARS'
    } = appointmentData;

    return {
      subject: `Appointment Reminder - Tomorrow at ${appointment_time}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Appointment Reminder</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #f59e0b; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background-color: #fffbeb; }
            .appointment-details { background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${business_name}</h1>
              <h2>Appointment Reminder</h2>
            </div>
            <div class="content">
              <p>Dear ${customer_name},</p>
              <p>This is a friendly reminder about your upcoming appointment:</p>
              
              <div class="appointment-details">
                <h3>Tomorrow's Appointment</h3>
                <p><strong>Date:</strong> ${new Date(appointment_date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> ${appointment_time}</p>
                <p><strong>Service:</strong> ${service_name || 'Service consultation'}</p>
                <p><strong>Vehicle:</strong> ${vehicle_info}</p>
              </div>
              
              <p>Please remember to arrive 10 minutes early. If you need to reschedule, please call us as soon as possible.</p>
              
              <p>We look forward to seeing you tomorrow!</p>
            </div>
            <div class="footer">
              <p><strong>${business_name}</strong></p>
              <p>Phone: ${business_phone}</p>
            </div>
          </div>
        </body>
        </html>
      `
    };
  }

  getInvoiceTemplate(invoiceData) {
    const {
      customer_name,
      invoice_number,
      invoice_date,
      due_date,
      total_amount,
      services = [],
      parts = [],
      business_name = 'Car Repair Garage',
      business_phone = '(555) 123-CARS',
      business_address = '123 Main Street, City, State 12345'
    } = invoiceData;

    const servicesHtml = services.map(service => `
      <tr>
        <td>${service.service_name}</td>
        <td>${service.quantity}</td>
        <td>$${parseFloat(service.unit_price).toFixed(2)}</td>
        <td>$${parseFloat(service.total_price).toFixed(2)}</td>
      </tr>
    `).join('');

    const partsHtml = parts.map(part => `
      <tr>
        <td>${part.part_name}</td>
        <td>${part.quantity_used}</td>
        <td>$${parseFloat(part.unit_price).toFixed(2)}</td>
        <td>$${parseFloat(part.total_price).toFixed(2)}</td>
      </tr>
    `).join('');

    return {
      subject: `Invoice ${invoice_number} - ${business_name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Invoice ${invoice_number}</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 700px; margin: 0 auto; padding: 20px; }
            .header { background-color: #1f2937; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; }
            .invoice-details { display: flex; justify-content: space-between; margin: 20px 0; }
            .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .invoice-table th, .invoice-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            .invoice-table th { background-color: #f2f2f2; }
            .total-row { font-weight: bold; background-color: #f9f9f9; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${business_name}</h1>
              <h2>Invoice</h2>
            </div>
            <div class="content">
              <div class="invoice-details">
                <div>
                  <p><strong>Bill To:</strong></p>
                  <p>${customer_name}</p>
                </div>
                <div>
                  <p><strong>Invoice #:</strong> ${invoice_number}</p>
                  <p><strong>Date:</strong> ${new Date(invoice_date).toLocaleDateString()}</p>
                  <p><strong>Due Date:</strong> ${due_date ? new Date(due_date).toLocaleDateString() : 'Upon receipt'}</p>
                </div>
              </div>
              
              ${services.length > 0 ? `
                <h3>Services</h3>
                <table class="invoice-table">
                  <thead>
                    <tr>
                      <th>Service</th>
                      <th>Qty</th>
                      <th>Unit Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${servicesHtml}
                  </tbody>
                </table>
              ` : ''}
              
              ${parts.length > 0 ? `
                <h3>Parts</h3>
                <table class="invoice-table">
                  <thead>
                    <tr>
                      <th>Part</th>
                      <th>Qty</th>
                      <th>Unit Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${partsHtml}
                  </tbody>
                </table>
              ` : ''}
              
              <table class="invoice-table">
                <tr class="total-row">
                  <td colspan="3" style="text-align: right;"><strong>Total Amount:</strong></td>
                  <td><strong>$${parseFloat(total_amount).toFixed(2)}</strong></td>
                </tr>
              </table>
              
              <p>Thank you for your business! Please remit payment by the due date.</p>
            </div>
            <div class="footer">
              <p><strong>${business_name}</strong></p>
              <p>${business_address}</p>
              <p>Phone: ${business_phone}</p>
            </div>
          </div>
        </body>
        </html>
      `
    };
  }

  // High-level email sending methods
  async sendAppointmentConfirmation(appointmentId) {
    try {
      // Get appointment details from database
      const query = `
        SELECT a.*, 
          CONCAT(c.first_name, ' ', c.last_name) as customer_name,
          c.email as customer_email,
          CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
          s.name as service_name
        FROM appointments a
        LEFT JOIN customers c ON a.customer_id = c.id
        LEFT JOIN vehicles v ON a.vehicle_id = v.id
        LEFT JOIN services s ON a.service_id = s.id
        WHERE a.id = ?
      `;

      const result = await executeQuery(query, [appointmentId]);
      if (!result.success || result.data.length === 0) {
        return { success: false, error: 'Appointment not found' };
      }

      const appointment = result.data[0];
      if (!appointment.customer_email) {
        return { success: false, error: 'Customer email not found' };
      }

      const template = this.getAppointmentConfirmationTemplate(appointment);
      return await this.sendEmail(
        appointment.customer_email,
        template.subject,
        template.html
      );
    } catch (error) {
      console.error('Send appointment confirmation error:', error);
      return { success: false, error: error.message };
    }
  }

  async sendAppointmentReminder(appointmentId) {
    try {
      // Get appointment details from database
      const query = `
        SELECT a.*, 
          CONCAT(c.first_name, ' ', c.last_name) as customer_name,
          c.email as customer_email,
          CONCAT(v.year, ' ', v.make, ' ', v.model) as vehicle_info,
          s.name as service_name
        FROM appointments a
        LEFT JOIN customers c ON a.customer_id = c.id
        LEFT JOIN vehicles v ON a.vehicle_id = v.id
        LEFT JOIN services s ON a.service_id = s.id
        WHERE a.id = ?
      `;

      const result = await executeQuery(query, [appointmentId]);
      if (!result.success || result.data.length === 0) {
        return { success: false, error: 'Appointment not found' };
      }

      const appointment = result.data[0];
      if (!appointment.customer_email) {
        return { success: false, error: 'Customer email not found' };
      }

      const template = this.getAppointmentReminderTemplate(appointment);
      return await this.sendEmail(
        appointment.customer_email,
        template.subject,
        template.html
      );
    } catch (error) {
      console.error('Send appointment reminder error:', error);
      return { success: false, error: error.message };
    }
  }

  async sendInvoice(invoiceId) {
    try {
      // Get invoice details from database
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
      if (!invoice.customer_email) {
        return { success: false, error: 'Customer email not found' };
      }

      // Get invoice line items
      const [servicesResult, partsResult] = await Promise.all([
        executeQuery(`
          SELECT wos.*, s.name as service_name
          FROM work_order_services wos
          LEFT JOIN services s ON wos.service_id = s.id
          WHERE wos.work_order_id = ?
        `, [invoice.work_order_id]),
        executeQuery(`
          SELECT wop.*, p.name as part_name
          FROM work_order_parts wop
          LEFT JOIN parts p ON wop.part_id = p.id
          WHERE wop.work_order_id = ?
        `, [invoice.work_order_id])
      ]);

      invoice.services = servicesResult.success ? servicesResult.data : [];
      invoice.parts = partsResult.success ? partsResult.data : [];

      const template = this.getInvoiceTemplate(invoice);
      return await this.sendEmail(
        invoice.customer_email,
        template.subject,
        template.html
      );
    } catch (error) {
      console.error('Send invoice error:', error);
      return { success: false, error: error.message };
    }
  }
}

// Create singleton instance
const emailService = new EmailService();

module.exports = emailService;