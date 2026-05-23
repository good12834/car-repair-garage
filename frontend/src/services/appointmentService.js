import api from './api.js'

class AppointmentService {
  async getAll() {
    return api.get('/appointments')
  }

  async getById(id) {
    return api.get(`/appointments/${id}`)
  }

  async create(appointmentData) {
    return api.post('/appointments', appointmentData)
  }

  async update(id, appointmentData) {
    return api.put(`/appointments/${id}`, appointmentData)
  }

  async delete(id) {
    return api.delete(`/appointments/${id}`)
  }

  async getByDate(date) {
    return api.get(`/appointments/date/${date}`)
  }

  async getByCustomer(customerId) {
    return api.get(`/customers/${customerId}/appointments`)
  }

  async getUpcoming() {
    return api.get('/appointments/upcoming')
  }

  async updateStatus(id, status) {
    return api.put(`/appointments/${id}/status`, { status })
  }

  async getAvailableSlots(date) {
    return api.get(`/appointments/available-slots/${date}`)
  }
}

export default new AppointmentService()