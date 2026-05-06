import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const signup = (data) => API.post('/auth/signup', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/update-profile', data).then(r => r.data);
export const changePassword = (data) => API.put('/auth/change-password', data).then(r => r.data);

// Products
export const getProducts = (params) => API.get('/products', { params });
export const getFeaturedProducts = () => API.get('/products/featured');
export const getProduct = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post('/products', data).then(r => r.data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data).then(r => r.data);
export const deleteProduct = (id) => API.delete(`/products/${id}`).then(r => r.data);
export const addReview = (id, data) => API.post(`/products/${id}/review`, data);
export const getAllProducts = (params) => API.get('/products', { params }).then(r => r.data);

// Cart
export const getCart = () => API.get('/cart');
export const addToCart = (data) => API.post('/cart', data);
export const updateCartItem = (productId, data) => API.put(`/cart/${productId}`, data);
export const removeFromCart = (productId) => API.delete(`/cart/${productId}`);
export const clearCart = () => API.delete('/cart');

// Orders
export const createOrder = (data) => API.post('/orders', data);
export const getMyOrders = () => API.get('/orders/my-orders');
export const getOrder = (id) => API.get(`/orders/${id}`);
export const getOrderById = (id) => API.get(`/orders/${id}`).then(r => r.data);
export const getAllOrders = () => API.get('/orders').then(r => r.data);
export const updateOrderStatus = (id, data) => API.put(`/orders/${id}/status`, data).then(r => r.data);

// Users
export const toggleWishlist = (productId) => API.post(`/users/wishlist/${productId}`);
export const getWishlist = () => API.get('/users/wishlist').then(r => r.data);
export const addAddress = (data) => API.post('/users/address', data);
export const removeAddress = (id) => API.delete(`/users/address/${id}`);
export const getAllUsers = () => API.get('/users').then(r => r.data);

export default API;
