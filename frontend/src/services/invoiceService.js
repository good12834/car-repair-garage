import api from './api.js'

class InvoiceService {
  async getAll() {
    return api.get('/invoices')
  }

  async getById(id) {
    return api.get(`/invoices/${id}`)
  }

  async create(invoiceData) {
    return api.post('/invoices', invoiceData)
  }

  async update(id, invoiceData) {
    return api.put(`/invoices/${id}`, invoiceData)
  }

  async delete(id) {
    return api.delete(`/invoices/${id}`)
  }

  async getByAppointment(appointmentId) {
    return api.get(`/appointments/${appointmentId}/invoice`)
  }

  async getByCustomer(customerId) {
    return api.get(`/customers/${customerId}/invoices`)
  }

  async updatePaymentStatus(id, status) {
    return api.put(`/invoices/${id}/payment-status`, { status })
  }

  async getOverdue() {
    return api.get('/invoices/overdue')
  }

  async getPending() {
    return api.get('/invoices/pending')
  }

  async generatePDF(id) {
    return api.get(`/invoices/${id}/pdf`, {
      headers: {
        'Accept': 'application/pdf',
      },
    })
  }
}

export default new InvoiceService()