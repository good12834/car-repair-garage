import api from './api.js'

class VehicleService {
  async getAll() {
    return api.get('/vehicles')
  }

  async getById(id) {
    return api.get(`/vehicles/${id}`)
  }

  async create(vehicleData) {
    return api.post('/vehicles', vehicleData)
  }

  async update(id, vehicleData) {
    return api.put(`/vehicles/${id}`, vehicleData)
  }

  async delete(id) {
    return api.delete(`/vehicles/${id}`)
  }

  async getByCustomer(customerId) {
    return api.get(`/customers/${customerId}/vehicles`)
  }

  async getServiceHistory(vehicleId) {
    return api.get(`/vehicles/${vehicleId}/services`)
  }

  async search(query) {
    return api.get(`/vehicles/search?q=${encodeURIComponent(query)}`)
  }
}

export default new VehicleService()