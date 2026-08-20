import apiClient from './client';

export async function placeOrder(payload) {
  const { data } = await apiClient.post('/orders', payload);
  return data;
}

export async function listOrders(params = {}) {
  const { data } = await apiClient.get('/orders', { params });
  return data;
}

export async function updateOrderStatus(id, payload) {
  const { data } = await apiClient.patch(`/orders/${id}`, payload);
  return data;
}
