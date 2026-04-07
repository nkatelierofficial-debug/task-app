import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

export function RequireAuth({ children }) {
  const { session } = useAuth();
  const loc = useLocation();
  if (!session.user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}

