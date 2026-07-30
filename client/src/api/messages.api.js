import axiosClient from './axiosClient';

export const messagesApi = {
  getConversations: () => axiosClient.get('/conversations'),
  getMessages: (conversationId) => axiosClient.get(`/conversations/${conversationId}/messages`),
  sendMessage: (conversationId, body) => axiosClient.post(`/conversations/${conversationId}/messages`, { body }),
  startConversation: (data) => axiosClient.post('/conversations', data),
  markRead: (conversationId) => axiosClient.patch(`/conversations/${conversationId}/read`),
};
