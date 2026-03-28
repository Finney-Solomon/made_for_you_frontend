import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true
});

api.interceptors.request.use((config) => {
  if (typeof document !== 'undefined') {
    const match = document.cookie.match(/(^|;\s*)mfy_access=([^;]*)/) || 
                  document.cookie.match(/(^|;\s*)m4u_token=([^;]*)/);
    if (match && match[2]) {
      const token = match[2];
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
