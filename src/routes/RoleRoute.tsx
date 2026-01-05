import { Navigate, Outlet } from "react-router-dom";
import { Role } from "../types/api";
import { useAuth } from "../auth/AuthContext";

export const RoleRoute = ({ role }: { role: Role }) => {
  const { role: userRole } = useAuth();

  if (userRole !== role) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
};
