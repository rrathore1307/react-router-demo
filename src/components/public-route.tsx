import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";

type Props = {
  children: ReactNode;
};

const PublicRoute = ({ children }: Props) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;