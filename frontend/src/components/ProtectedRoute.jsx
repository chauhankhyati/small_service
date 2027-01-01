
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles = [] }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    const dashboard = user.role === "admin"
      ? "/admin/dashboard"
      : user.role === "provider"
      ? "/provider/dashboard"
      : "/user/dashboard";

    return <Navigate to={dashboard} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
