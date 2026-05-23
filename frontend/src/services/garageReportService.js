import api from './api.js'

class GarageReportService {
  async getAll(params = {}) {
    const queryParams = new URLSearchParams()
    if (params.page) queryParams.append('page', params.page)
    if (params.limit) queryParams.append('limit', params.limit)
    if (params.search) queryParams.append('search', params.search)
    if (params.status) queryParams.append('status', params.status)
    if (params.startDate) queryParams.append('startDate', params.startDate)
    if (params.endDate) queryParams.append('endDate', params.endDate)

    const queryString = queryParams.toString()
    return api.get(`/garage-reports${queryString ? '?' + queryString : ''}`)
  }

  async getById(id) {
    return api.get(`/garage-reports/${id}`)
  }

  async getStats() {
    return api.get('/garage-reports/stats')
  }
}

export default new GarageReportService()