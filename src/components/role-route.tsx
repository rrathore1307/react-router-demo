import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";

type RoleRouteProps = {
  children: ReactNode;
  allowedRoles: string[];
};

const RoleRoute = ({ children, allowedRoles }: RoleRouteProps) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleRoute;