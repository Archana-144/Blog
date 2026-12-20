import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getLoggedInUser } from "../services/authService";

interface AdminRouteProps {
  children: ReactNode;
}

function AdminRoute({ children }: AdminRouteProps) {
  const user = getLoggedInUser();

  // If not logged in, redirect to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If logged in but not admin, deny access and redirect to home
  if (!user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  // If admin, allow access
  return <>{children}</>;
}

export default AdminRoute;
