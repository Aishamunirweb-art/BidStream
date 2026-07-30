import axiosClient from './axiosClient';

export const adminApi = {
  getDashboardStats: () => axiosClient.get('/admin/dashboard'),
  getAnalytics: () => axiosClient.get('/admin/analytics'),

  // Users
  getUsers: () => axiosClient.get('/users'),
  updateUserStatus: (id, data) => axiosClient.patch(`/users/${id}/status`, data),
  deleteUser: (id) => axiosClient.delete(`/users/${id}`),

  // Categories
  getCategories: () => axiosClient.get('/categories'),
  createCategory: (data) => axiosClient.post('/categories', data),
  updateCategory: (id, data) => axiosClient.patch(`/categories/${id}`, data),
  deleteCategory: (id) => axiosClient.delete(`/categories/${id}`),

  // Auctions
  getAuctions: () => axiosClient.get('/auctions'),
  updateAuctionStatus: (id, data) => axiosClient.patch(`/auctions/${id}`, data),
  deleteAuction: (id) => axiosClient.delete(`/auctions/${id}`),

  // Reports & Disputes
  getReports: () => axiosClient.get('/reports/admin'),
  updateReportStatus: (id, data) => axiosClient.patch(`/reports/${id}/status`, data),
  getDisputes: () => axiosClient.get('/disputes/admin'),
  updateDisputeStatus: (id, data) => axiosClient.patch(`/disputes/${id}/status`, data),
};
