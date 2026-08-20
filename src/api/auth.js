import apiClient from './client';

export async function adminLogin(username, password) {
  const { data } = await apiClient.post('/admin/login', { username, password });
  return data;
}

export async function adminMe() {
  const { data } = await apiClient.get('/admin/me');
  return data;
}
