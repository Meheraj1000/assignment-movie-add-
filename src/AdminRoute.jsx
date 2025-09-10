import React from "react";
import { useAuth } from "./AuthProvider";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="text-center mt-20 text-xl font-bold">Loading...</div>;
  if (!user || user.role !== "admin") return <Navigate to="/login" />;

  return children;
};

export default AdminRoute;
