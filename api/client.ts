import axios from 'axios';

/**
 * Axios client for WooCommerce Store API
 *
 * Base URL: https://www.mojaapoteka-webshop.net/wp-json/wc/store
 *
 * This is a guest-only client - no authentication required for:
 * - Browsing products
 * - Viewing categories
 * - Searching
 */
export const wooClient = axios.create({
  baseURL: 'https://www.mojaapoteka-webshop.net/wp-json/wc/store',
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache',
  },
  timeout: 15000,
});

// Response interceptor for debugging
wooClient.interceptors.response.use(
  (response) => {
    // Log pagination metadata from headers
    if (response.headers['x-wp-total']) {
      console.log('📦 Total items:', response.headers['x-wp-total']);
      console.log('📄 Total pages:', response.headers['x-wp-totalpages']);
    }
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
