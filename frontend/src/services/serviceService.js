import api from './api.js'

class ServiceService {
  async getAll() {
    return api.get('/services')
  }

  async getById(id) {
    return api.get(`/services/${id}`)
  }

  async create(serviceData) {
    return api.post('/services', serviceData)
  }

  async update(id, serviceData) {
    return api.put(`/services/${id}`, serviceData)
  }

  async delete(id) {
    return api.delete(`/services/${id}`)
  }

  async getPopular() {
    return api.get('/services/popular')
  }

  async getByCategory(category) {
    return api.get(`/services/category/${category}`)
  }

  async search(query) {
    return api.get(`/services/search?q=${encodeURIComponent(query)}`)
  }
}

export default new ServiceService()