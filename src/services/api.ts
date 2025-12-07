import axios from 'axios';
import type { AxiosError, AxiosResponse } from 'axios';

// ===========================================
// API CONFIGURATION
// ===========================================

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// ===========================================
// REQUEST INTERCEPTOR - Add auth token
// ===========================================

apiClient.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('user');
    if (user) {
      const { token } = JSON.parse(user);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ===========================================
// RESPONSE INTERCEPTOR - Handle errors
// ===========================================

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - logout user
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ===========================================
// TYPE DEFINITIONS
// ===========================================

export interface User {
  _id: string;
  name: string;
  email: string;
  picture?: string;
  googleId?: string;
  token?: string;
  isAdmin?: boolean;
}

export interface Turf {
  _id: string;
  name: string;
  location: string;
  city?: string;
  pricePerHour: number;
  imageUrl?: string;
  sports?: string[];
  rating?: number;
  totalReviews?: number;
  distance?: number | null;
  amenities?: string[];
  description?: string;
  images?: string[];
}

export interface Booking {
  _id: string;
  user: string;
  turf: string | Turf;
  date: string;
  timeSlot: string;
  status: string;
  createdAt: string;
}

// ===========================================
// API METHODS
// ===========================================

export const authAPI = {
  login: (credentials: any) => apiClient.post('/api/auth/login', credentials),
  register: (userData: any) => apiClient.post('/api/auth/register', userData),
  googleAuth: (credential: string) => apiClient.post('/api/auth/google', { credential }),
  getProfile: (userId: string) => apiClient.get(`/api/auth/profile/${userId}`),
};

export const turfAPI = {
  getAll: (params?: any) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key]) queryParams.append(key, params[key].toString());
      });
    }
    return apiClient.get(`/api/turfs?${queryParams.toString()}`);
  },
  getById: (id: string) => apiClient.get(`/api/turfs/${id}`),
  getCities: () => apiClient.get('/api/turfs/cities'),
  create: (turfData: any) => apiClient.post('/api/turfs', turfData),
};

export const bookingAPI = {
  create: (bookingData: any) => apiClient.post('/api/bookings', bookingData),
  getUserBookings: (userId: string) => apiClient.get(`/api/bookings/${userId}`),
  getBookedSlots: (turfId: string, date: string) => apiClient.get(`/api/bookings/slots/${turfId}/${date}`),
  cancel: (id: string) => apiClient.delete(`/api/bookings/${id}`),
};

export default apiClient;
