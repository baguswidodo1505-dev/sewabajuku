import { api } from './client'

export const productApi = {
  list: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== '' && v !== null)
    ).toString()
    return api.get(`/products${query ? `?${query}` : ''}`)
  },
  detail: (id) => api.get(`/products/${id}`),
  mine: () => api.get('/products/mine/list'),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.del(`/products/${id}`)
}
