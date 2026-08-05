import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuth, role } = useAuth();

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <h3 style={{ padding: "24px" }}>Access Denied</h3>;
  }

  return <Outlet />;
};

export default ProtectedRoute;