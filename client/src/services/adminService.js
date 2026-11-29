import api from './api';

export const adminService = {
  // Get admin dashboard metrics & stats
  async getDashboard() {
    const response = await api.get('/admin/dashboard');
    return response.data.data.stats;
  },

  // Get users
  async getUsers() {
    const response = await api.get('/admin/users');
    return response.data.data.users || [];
  },

  // Update user status/role
  async updateUserStatus(id, data) {
    const response = await api.patch(`/admin/users/${id}/status`, data);
    return response.data.data;
  },

  // Get listings for moderation
  async getListings() {
    const response = await api.get('/admin/listings');
    return response.data.data.listings || [];
  },

  // Moderate listing status or toggle featured
  async updateListingStatus(id, data) {
    const response = await api.patch(`/admin/listings/${id}/status`, data);
    return response.data.data;
  },

  // Get safety reports
  async getReports() {
    const response = await api.get('/admin/reports');
    return response.data.data.reports || [];
  },

  // Update report status (e.g. resolve)
  async updateReportStatus(id, data) {
    const response = await api.patch(`/admin/reports/${id}/status`, data);
    return response.data.data;
  },

  // Create new category
  async createCategory(categoryData) {
    const response = await api.post('/admin/categories', categoryData);
    return response.data.data;
  },

  // Update category
  async updateCategory(id, categoryData) {
    const response = await api.put(`/admin/categories/${id}`, categoryData);
    return response.data.data;
  },

  // Delete category
  async deleteCategory(id) {
    const response = await api.delete(`/admin/categories/${id}`);
    return response.data;
  },
};
