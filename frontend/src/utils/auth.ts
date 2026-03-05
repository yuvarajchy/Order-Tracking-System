// import { toast } from "react-toastify";
// import { STORAGE_KEY } from 'globalConstants/rootConstants';

// export const logout = () => {
//   // Display toast notification
//   toast.error("You have been logged out.");

//   // Clear authentication-related storage
//   localStorage.removeItem(STORAGE_KEY);
//   sessionStorage.clear();

//   // Redirect user to login page
//   window.location.href = "/";

//   // Force page reload to clear any cached data
//   setTimeout(() => {
//     window.location.reload();
//   }, 1000);
// };

// export const isTokenExpired = (token: string): boolean => {
//   try {
//     const payload = JSON.parse(atob(token.split('.')[1]));
//     const expiryTime = payload.exp * 1000; // Convert to milliseconds
//     return Date.now() >= expiryTime;
//   } catch (error) {
//     return true; // If token is invalid, consider it expired
//   }
// }; 









import { toast } from "react-toastify";
import { STORAGE_KEY } from 'globalConstants/rootConstants';

const LOGIN_TIMESTAMP_KEY = 'LOGIN_TIMESTAMP';
const TOKEN_KEY = STORAGE_KEY;

// Logout the user
export const logout = (message?: string) => {
  toast.error( message || "You have been logged out.");

  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(LOGIN_TIMESTAMP_KEY);
  sessionStorage.clear();

  // window.location.href = "/";

  setTimeout(() => {
    window.location.href = "/";
  }, 1500);
};

// Save login timestamp
export const storeLoginTimestamp = () => {
  localStorage.setItem(LOGIN_TIMESTAMP_KEY, Date.now().toString());
};

// Check if 24 hours passed since login
export const isLoginExpired = (): boolean => {
  const loginTimestamp = localStorage.getItem(LOGIN_TIMESTAMP_KEY);
  if (!loginTimestamp) return true;

  const loginTime = parseInt(loginTimestamp, 10);
  return Date.now() - loginTime >= 86400000; // 24 hours in ms
};

// Check if token is expired based on JWT and login time
export const isTokenExpired = (token: string): boolean => {
  if (isLoginExpired()) return true;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiryTime = payload.exp * 1000;
    return Date.now() >= expiryTime;
  } catch (e) {
    return true;
  }
};
