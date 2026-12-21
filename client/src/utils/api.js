import axios from 'axios';

/**
 * Determine the API base URL.
 *
 * - In development: Vite proxy forwards /api → localhost:5000 (see vite.config.js)
 * - In production: VITE_API_URL is set at build time on Vercel
 *
 * Handles both formats of VITE_API_URL:
 *   "https://backend.onrender.com"      → appends /api
 *   "https://backend.onrender.com/api"  → uses as-is
 */
function getBaseURL() {
  const envUrl = import.meta.env.VITE_API_URL;
  if (envUrl) {
    const cleaned = envUrl.replace(/\/+$/, '');
    return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
  }
  // When running on the same origin (both frontend & backend on Render), use relative /api
  if (typeof window !== 'undefined' && window.location.hostname.includes('onrender.com')) {
    return '/api';
  }
  // In local development, use the Vite proxy
  if (import.meta.env.DEV) {
    return '/api';
  }
  // In production outside Render (e.g. Vercel), default to the live Render backend
  return 'https://aniket-portfolio-u5zu.onrender.com/api';
}

const api = axios.create({
  baseURL: getBaseURL(),
  headers: { 'Content-Type': 'application/json' },
  timeout: 50000, // 50s — allow Render free-tier cold starts
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.msg;
    if (!message) {
      if (error.code === 'ECONNABORTED') {
        message = 'Server is waking up or timed out. Please retry in a few seconds or email directly.';
      } else if (!error.response) {
        message = 'Contact server is temporarily unreachable. Please try again shortly or email directly.';
      } else {
        message = error.message || 'Something went wrong';
      }
    }
    return Promise.reject(new Error(message));
  }
);

export const fetchProjects = (params) => api.get('/projects', { params });
export const fetchSkills = () => api.get('/skills');
export const submitContactForm = (data) => api.post('/contact', data);

export default api;
