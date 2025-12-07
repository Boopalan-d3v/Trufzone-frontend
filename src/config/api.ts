// API Configuration
// Uses environment variable in production, falls back to localhost in development

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API = {
  BASE_URL: API_BASE_URL,
  AUTH: `${API_BASE_URL}/api/auth`,
  TURFS: `${API_BASE_URL}/api/turfs`,
  BOOKINGS: `${API_BASE_URL}/api/bookings`,
};

export default API;
