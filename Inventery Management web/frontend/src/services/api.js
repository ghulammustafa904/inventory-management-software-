import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Auth
export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);
export const forgotPassword = (data) => api.post('/auth/forgot-password', data);
export const resetPassword = (token, data) => api.post(`/auth/reset-password/${token}`, data);

// Dashboard
export const getDashboardStats = () => api.get('/dashboard/stats');
export const getChartData = (type, period) => api.get(`/dashboard/charts?type=${type}&period=${period}`);

// Products
export const getProducts = (params) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const exportProducts = (params) => api.get('/products/export', { params, responseType: 'blob' });
export const getDeadStock = () => api.get('/products/dead-stock');

// Stock
export const createStockIn = (data) => api.post('/stock/in', data);
export const getStockIns = (params) => api.get('/stock/in', { params });
export const exportStockIns = (params) => api.get('/stock/in/export', { params, responseType: 'blob' });
export const createStockOut = (data) => api.post('/stock/out', data);
export const getStockOuts = (params) => api.get('/stock/out', { params });
export const exportStockOuts = (params) => api.get('/stock/out/export', { params, responseType: 'blob' });

// Categories
export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const exportCategories = () => api.get('/categories/export', { responseType: 'blob' });

// Suppliers
export const getSuppliers = () => api.get('/suppliers');
export const createSupplier = (data) => api.post('/suppliers', data);
export const exportSuppliers = () => api.get('/suppliers/export', { responseType: 'blob' });

// Auctions
export const getAuctions = () => api.get('/auctions');
export const createAuction = (data) => api.post('/auctions', data);
export const updateAuction = (id, data) => api.put(`/auctions/${id}`, data);
export const exportAuctions = () => api.get('/auctions/export', { responseType: 'blob' });

// Notifications
export const getNotifications = () => api.get('/notifications');
export const markAsRead = (id) => api.put(`/notifications/${id}/read`);
export const exportNotifications = () => api.get('/notifications/export', { responseType: 'blob' });

export default api;
