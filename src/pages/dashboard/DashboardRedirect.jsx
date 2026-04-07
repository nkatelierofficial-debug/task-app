import React from "react";
import { Navigate } from "react-router-dom";

export default function DashboardRedirect() {
  return <Navigate to="/app" replace />;
}

