import axiosClient from './axiosClient';

export const watchlistApi = {
  getWatchlist: () => axiosClient.get('/watchlist'),
  add: (auctionId) => axiosClient.post(`/watchlist/${auctionId}`),
  remove: (auctionId) => axiosClient.delete(`/watchlist/${auctionId}`),
};
