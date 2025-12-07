// API Configuration
// Uses environment variable in production, falls back to localhost in development

let API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// FIX: Handle mismatch between Vercel env var and actual backend URL
if (API_BASE_URL.includes('turfzone-api.onrender.com')) {
  console.warn('Correcting API URL from turfzone-api.onrender.com to turfzone-backend.onrender.com');
  API_BASE_URL = API_BASE_URL.replace('turfzone-api.onrender.com', 'turfzone-backend.onrender.com');
}

export const API = {
  BASE_URL: API_BASE_URL,
  AUTH: `${API_BASE_URL}/api/auth`,
  TURFS: `${API_BASE_URL}/api/turfs`,
  BOOKINGS: `${API_BASE_URL}/api/bookings`,
};

export default API;
