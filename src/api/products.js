import apiClient from './client';

export async function listProducts(params = {}) {
  const { data } = await apiClient.get('/products', { params });
  return data;
}

export async function getProduct(slug) {
  const { data } = await apiClient.get(`/products/${slug}`);
  return data;
}

export async function getProductById(id) {
  const { data } = await apiClient.get(`/products/id/${id}`);
  return data;
}

export async function createProduct(payload) {
  const { data } = await apiClient.post('/products', payload);
  return data;
}

export async function updateProduct(id, payload) {
  const { data } = await apiClient.put(`/products/${id}`, payload);
  return data;
}

export async function deleteProduct(id) {
  const { data } = await apiClient.delete(`/products/${id}`);
  return data;
}
