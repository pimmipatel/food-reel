import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../pages/auth/AuthContext';

const ProtectedRoute = ({ children, allowedTypes = ['user', 'partner'] }) => {
  const { user, userType, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
    );
  }

  if (!user) {
    // Redirect to main login gateway
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedTypes.includes(userType)) {
    // If not authorized for this type, go home
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
