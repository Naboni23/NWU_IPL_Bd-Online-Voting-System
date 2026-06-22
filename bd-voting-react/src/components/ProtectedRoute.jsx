import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ roleRequired }) => {
  const { token, user } = useContext(AuthContext);

  if (!token) {
    // If no token, redirect to appropriate login
    return <Navigate to={roleRequired === 'admin' ? '/admin/login' : '/voter/login'} replace />;
  }

  if (roleRequired && user?.role !== roleRequired) {
    // If token exists but wrong role
    return <Navigate to="/" replace />;
  }

  // If authorized, render children routes
  return <Outlet />;
};

export default ProtectedRoute;
