import axiosClient from './axiosClient';

export const auctionsApi = {
  getAuctions: (params) => axiosClient.get('/auctions', { params }),
  getFeatured: () => axiosClient.get('/auctions/featured'),
  getById: (id) => axiosClient.get(`/auctions/${id}`),
  create: (data) => axiosClient.post('/auctions', data),
  update: (id, data) => axiosClient.patch(`/auctions/${id}`, data),
  delete: (id) => axiosClient.delete(`/auctions/${id}`),
  getSellerAuctions: (params) => axiosClient.get('/auctions/seller/mine', { params }),
  getSellerAnalytics: () => axiosClient.get('/auctions/seller/analytics'),
};
