import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth(); // Log වෙලාද නැද්ද කියලා බලනවා

  if (!isAuthenticated) {
    // Log වෙලා නැත්නම්, /login page එකට යවනවා
    return <Navigate to="/login" replace />; 
  }

  // Log වෙලා නම්, DashboardLayout එකේ අනිත් කොටස් පෙන්නනවා
  return <Outlet />;
}

export default ProtectedRoute;