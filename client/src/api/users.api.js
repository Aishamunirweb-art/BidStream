import axiosClient from './axiosClient';

export const usersApi = {
  getProfile: () => axiosClient.get('/users/me'),
  updateProfile: (data) => axiosClient.patch('/users/me', data),
  updatePassword: (data) => axiosClient.patch('/users/me/password', data),
  deleteAccount: () => axiosClient.delete('/users/me'),
};
