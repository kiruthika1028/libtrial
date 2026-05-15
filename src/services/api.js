import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token from cookies
api.interceptors.request.use(
  (config) => {
    // In Next.js, cookies are usually handled by the browser automatically if using httpOnly.
    // But since we are storing it in a cookie named 'token', and if it's not httpOnly, we might need to send it.
    // However, for Next.js App Router, it's often better to let the browser send cookies naturally.
    // If you need to manually attach it:
    // const token = document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1];
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
