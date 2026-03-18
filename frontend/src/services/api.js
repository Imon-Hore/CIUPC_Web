import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/user'),
  refreshToken: () => api.post('/auth/refresh'),
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
};

// Events endpoints
export const eventsAPI = {
  getAll: () => api.get('/public/events'),
  getById: (id) => api.get(`/public/events/${id}`),
  getAdminList: () => api.get('/admin/events'),
  create: (data) => api.post('/admin/events', data),
  update: (id, data) => api.put(`/admin/events/${id}`, data),
  delete: (id) => api.delete(`/admin/events/${id}`),
  register: (eventId) => api.post(`/events/${eventId}/register`),
  getMyRegistrations: () => api.get('/user/event-registrations'),
  cancelRegistration: (registrationId) => api.delete(`/event-registrations/${registrationId}`),
};

// Gallery endpoints
export const galleryAPI = {
  getAll: () => api.get('/public/gallery'),
  getByCategory: (category) => api.get(`/public/gallery/${category}`),
  upload: (data) => api.post('/admin/gallery', data),
  update: (id, data) => api.put(`/admin/gallery/${id}`, data),
  delete: (id) => api.delete(`/admin/gallery/${id}`),
};

// Registrations endpoints
export const registrationsAPI = {
  registerAsGM: (data) => api.post('/gm-registration', data),
  getGMRegistrations: () => api.get('/admin/gm-registrations'),
  verifyGMPayment: (id) => api.put(`/admin/gm-registrations/${id}/verify`),
  getAllRegistrations: () => api.get('/admin/event-registrations'),
  getEventRegistrations: (eventId) => api.get(`/admin/event-registrations/${eventId}`),
  markAttendance: (registrationId, data) => api.put(`/admin/event-registrations/${registrationId}/attendance`, data),
  issueCertificate: (registrationId) => api.post(`/admin/event-registrations/${registrationId}/certificate`),
};

// Payment endpoints
export const paymentsAPI = {
  initiate: (data) => api.post('/payments', data),
  checkStatus: (transactionId) => api.get(`/payments/status/${transactionId}`),
  verify: (data) => api.post('/payments/verify', data),
  getAll: () => api.get('/admin/payments'),
  getUserPayments: (userId) => api.get(`/admin/payments/${userId}`),
  verifyManual: (id, data) => api.put(`/admin/payments/${id}/verify`, data),
  refund: (id, data) => api.post(`/admin/payments/${id}/refund`, data),
};

// Admin endpoints
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/analytics/dashboard'),
  getMemberStats: () => api.get('/admin/analytics/members'),
  getEventStats: () => api.get('/admin/analytics/events'),
  getPaymentStats: () => api.get('/admin/analytics/payments'),
  getAllMembers: () => api.get('/admin/members'),
  getMemberDetails: (id) => api.get(`/admin/members/${id}`),
  updateMemberRole: (id, data) => api.put(`/admin/members/${id}/role`, data),
  updateMemberStatus: (id, data) => api.put(`/admin/members/${id}/status`, data),
  sendBulkEmail: (data) => api.post('/admin/members/send-email', data),
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data) => api.put('/admin/settings', data),
};

// Club info
export const clubAPI = {
  getStats: () => api.get('/public/club-stats'),
  getHealth: () => api.get('/health'),
};

export default api;
