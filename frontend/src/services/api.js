import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('spendwise_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401 && !String(error.config?.url).includes('/auth/login')) {
      localStorage.removeItem('spendwise_token');
      localStorage.removeItem('spendwise_user');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = error => error.response?.data?.message || error.message || 'Something went wrong.';
export default api;
