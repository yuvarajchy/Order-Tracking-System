export const API_URL = import.meta.env.VITE_API_URL;
export const STORAGE_KEY = 'order-tracking';

const base_URL = 'http://localhost:3000/api';

export const rootConstants = Object.freeze({
  LOGIN_URL: `${base_URL}/auth/signin`,
  SIGNUP_URL: `${base_URL}/auth/signup`,
  ORDER_URL: `${base_URL}/orders`,
});