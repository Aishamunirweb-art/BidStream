import axiosClient from './axiosClient';

export const notificationsApi = {
  getNotifications: () => axiosClient.get('/notifications'),
  markRead: (id) => axiosClient.patch(`/notifications/${id}/read`),
  markAllRead: () => axiosClient.patch('/notifications/read-all'),
  delete: (id) => axiosClient.delete(`/notifications/${id}`),
};
