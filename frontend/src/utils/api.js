import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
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

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
  updatePreferences: (preferences) => api.put('/auth/preferences', { preferences })
};

// Verification API calls
export const verificationAPI = {
  verify: (data) => api.post('/verify', data)
};

// Monitoring API calls
export const monitoringAPI = {
  monitorSocialMedia: (data) => api.post('/monitor/social-media', data),
  checkCorporateAnnouncements: () => api.get('/monitor/corporate-announcements')
};

// Alerts API calls
export const alertsAPI = {
  getAlerts: (params) => api.get('/alerts', { params }),
  createAlert: (alertData) => api.post('/alerts', alertData),
  updateAlert: (id, updates) => api.patch(`/alerts/${id}`, updates),
  deleteAlert: (id) => api.delete(`/alerts/${id}`)
};

// Dashboard API calls
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getFraudPatterns: () => api.get('/dashboard/patterns'),
  getRecentActivity: () => api.get('/dashboard/activity')
};

export default api;