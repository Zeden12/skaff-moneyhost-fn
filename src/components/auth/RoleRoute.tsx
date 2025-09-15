import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface RoleRouteProps {
  children: React.ReactNode;
  allowedRoles: string | string[];
}

const RoleRoute: React.FC<RoleRouteProps> = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  // If no user (shouldn't happen since ProtectedRoute handles this)
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  // Convert allowedRoles to array for easier checking
  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  
  // Check if user's role is allowed
  if (!rolesArray.includes(user.role || '')) {
    // Redirect to user's own dashboard based on their role
    switch (user.role) {
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      case 'agent':
        return <Navigate to="/agent/dashboard" replace />;
      case 'company':
        return <Navigate to="/company/dashboard" replace />;
      case 'user':
      default:
        return <Navigate to="/user/dashboard" replace />;
    }
  }

  // If role is allowed, render children
  return <>{children}</>;
};

export default RoleRoute;