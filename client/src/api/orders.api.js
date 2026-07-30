import axiosClient from './axiosClient';

export const ordersApi = {
  getBuyerOrders: () => axiosClient.get('/orders/mine'),
  getSellerOrders: () => axiosClient.get('/orders/seller'),
  getAllAdmin: () => axiosClient.get('/orders/admin/all'),
  updateStatus: (id, status) => axiosClient.patch(`/orders/${id}/status`, { status }),
};
