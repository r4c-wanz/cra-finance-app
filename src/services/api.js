import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);

    // Extract meaningful error message
    let errorMessage = 'Terjadi kesalahan pada server';

    if (error.response) {
      // Server responded with error status
      errorMessage =
        error.response.data?.message || 
        error.response.data?.error ||
        `Error ${error.response.status}: ${error.response.statusText}`;
    } else if (error.request) {
      // Request made but no response received
      errorMessage = 'Tidak ada response dari server. Periksa koneksi internet.';
    } else {
      // Something else happened
      errorMessage = error.message || 'Terjadi kesalahan tidak terduga';
    }

    // Create enhanced error object
    const enhancedError = new Error(errorMessage);
    enhancedError.status = error.response?.status;
    enhancedError.data = error.response?.data;

    return Promise.reject(enhancedError);
  }
);

export default api;
