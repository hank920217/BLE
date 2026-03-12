import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';

// ProtectedRoute ensures that only logged-in administrators can access
// certain routes. If the user is not authenticated they are redirected
// to the admin login page while preserving the current location so the
// user can be redirected back after logging in.
export default function ProtectedRoute() {
  const { isAdmin } = useAdminAuth();
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to="/admin-login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}