import React from 'react';
import { Navigate } from 'react-router-dom';

const PublicRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const accessToken = localStorage.getItem('order-tracking');
  const isAuthenticated = Boolean(accessToken && accessToken.trim() !== '');

  if (isAuthenticated) {
    return <Navigate to="/orders" replace />;
  }
  return children;
};

export default PublicRoute;