import api from './api.js'

class PaymentService {
  async getAll() {
    return api.get('/payments')
  }

  async getById(id) {
    return api.get(`/payments/${id}`)
  }

  async getByInvoice(invoiceId) {
    return api.get(`/payments/invoice/${invoiceId}`)
  }

  async getByCustomer(customerId) {
    return api.get(`/payments/customer/${customerId}`)
  }

  async create(paymentData) {
    return api.post('/payments', paymentData)
  }

  async processStripePayment({ amount, currency, cardToken, description, invoiceId, customerId, metadata }) {
    return api.post('/payments/stripe', {
      amount,
      currency: currency || 'usd',
      cardToken,
      description,
      invoiceId,
      customerId,
      metadata,
    })
  }

  async createStripeIntent({ amount, currency, invoiceId, customerId, metadata }) {
    return api.post('/payments/stripe/create-intent', {
      amount,
      currency: currency || 'usd',
      invoiceId,
      customerId,
      metadata,
    })
  }

  async confirmStripePayment(paymentIntentId) {
    return api.post('/payments/stripe/confirm', { paymentIntentId })
  }

  async processCashPayment({ amount, invoiceId, customerId, receivedBy, notes }) {
    return api.post('/payments/cash', {
      amount,
      invoiceId,
      customerId,
      receivedBy,
      notes,
    })
  }

  async refund(paymentId, { amount, reason }) {
    return api.post(`/payments/${paymentId}/refund`, { amount, reason })
  }

  async getStripeConfig() {
    return api.get('/payments/stripe/config')
  }

  async updateStripeConfig(config) {
    return api.put('/payments/stripe/config', config)
  }

  async getPaymentStats({ startDate, endDate } = {}) {
    const params = new URLSearchParams()
    if (startDate) params.append('startDate', startDate)
    if (endDate) params.append('endDate', endDate)
    return api.get(`/payments/stats?${params.toString()}`)
  }
}

export default new PaymentService()
