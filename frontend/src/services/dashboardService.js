// src/services/dashboardService.js
import api from './api';

export const dashboardService = {
  // Get dashboard statistics
  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  // Get recent appointments
  getRecentAppointments: async () => {
    const response = await api.get('/dashboard/recent-appointments');
    return response.data;
  },

  // Get revenue data
  getRevenueData: async (period = 'monthly') => {
    const response = await api.get(`/dashboard/revenue?period=${period}`);
    return response.data;
  },

  // Get service statistics
  getServiceStats: async () => {
    const response = await api.get('/dashboard/service-stats');
    return response.data;
  }
};