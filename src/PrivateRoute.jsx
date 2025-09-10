import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  const role = localStorage.getItem("role"); // User role stored in localStorage

  if (loading) return <div>Loading...</div>; // show loading while checking auth
  if (!user) return <Navigate to="/login" replace />; // redirect if not logged in
  if (adminOnly && role !== "admin") return <Navigate to="/" replace />; // redirect if not admin

  return children; // render children if authorized
};

export default PrivateRoute;
