// src/services/customerService.js
import api from './api';

export const customerService = {
  // Get all customers
  getAll: async () => {
    const response = await api.get('/customers');
    return response.data;
  },

  // Get customer by ID
  getById: async (id) => {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  // Create new customer
  create: async (customerData) => {
    const response = await api.post('/customers', customerData);
    return response.data;
  },

  // Update customer
  update: async (id, customerData) => {
    const response = await api.put(`/customers/${id}`, customerData);
    return response.data;
  },

  // Delete customer
  delete: async (id) => {
    const response = await api.delete(`/customers/${id}`);
    return response.data;
  },

  // Get customer vehicles
  getVehicles: async (customerId) => {
    const response = await api.get(`/customers/${customerId}/vehicles`);
    return response.data;
  }
};