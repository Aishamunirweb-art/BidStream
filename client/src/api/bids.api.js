import axiosClient from './axiosClient';

export const bidsApi = {
  placeBid: (data) => axiosClient.post('/bids', data),
  getMyBids: () => axiosClient.get('/bids/mine'),
  getAuctionBids: (auctionId) => axiosClient.get(`/bids/auctions/${auctionId}/bids`),
};
