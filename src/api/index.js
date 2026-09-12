import { api } from './client'

export const bookingApi = {
  create: (data) => api.post('/bookings', data),
  mine: () => api.get('/bookings/mine'),
  detail: (id) => api.get(`/bookings/${id}`)
}

export const paymentApi = {
  create: (bookingId) => api.post('/payments/create', { bookingId }),
  status: (bookingId) => api.get(`/payments/status/${bookingId}`),
  confirmClient: (bookingId, transactionStatus) =>
    api.post('/payments/confirm-client', { bookingId, transactionStatus })
}

export const requestApi = {
  create: (data) => api.post('/requests', data),
  mine: () => api.get('/requests/mine'),
  incoming: () => api.get('/requests/incoming'),
  makeOffer: (requestId, data) => api.post(`/requests/${requestId}/offers`, data)
}

export const wishlistApi = {
  list: () => api.get('/wishlist'),
  add: (productId) => api.post(`/wishlist/${productId}`),
  remove: (productId) => api.del(`/wishlist/${productId}`)
}

export const reviewApi = {
  create: (data) => api.post('/reviews', data)
}

export const chatApi = {
  conversations: () => api.get('/chat/conversations'),
  startConversation: (providerId, productId) => api.post('/chat/conversations', { providerId, productId }),
  messages: (conversationId) => api.get(`/chat/conversations/${conversationId}/messages`),
  sendMessage: (conversationId, text) => api.post(`/chat/conversations/${conversationId}/messages`, { text })
}
