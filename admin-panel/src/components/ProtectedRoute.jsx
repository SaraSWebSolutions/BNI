import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, roles }) {
  const { token } = useAuth();
  const user = JSON.parse(localStorage.getItem("user")||"null");

  if (!user) return <Navigate to="/" />;

  if (roles && !roles.includes(user?.role)) {
    return <div>Access Denied</div>;
  }

  return children;
}