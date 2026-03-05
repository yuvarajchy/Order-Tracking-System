import { STORAGE_KEY } from 'globalConstants/rootConstants';
import { isTokenExpired, logout } from '../utils/auth';

export function authHeader(jsonType = true) {
  const authDetails = localStorage.getItem(STORAGE_KEY);

  const type = jsonType
    ? { 'Content-Type': 'application/json' }
    : { 'Content-Type': '' };

  if (authDetails) {
    // Check if token is expired
    if (isTokenExpired(authDetails)) {
      logout();
      return { ...type };
    }

    const tokenType = 'BEARER';
    const accessToken = authDetails;
    const authorization = `${tokenType} ${accessToken}`;
    return { Authorization: authorization, ...type };
  }
  return { ...type };
}