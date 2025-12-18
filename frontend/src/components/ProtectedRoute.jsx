import React from "react";
import { Navigate, useParams } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  // 1. Get User Data
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;
  const { id } = useParams(); // Get the ID from the URL (e.g. /app/123/...)

  // 2. Not Logged In? -> Go to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. Wrong Role? -> Go to THEIR actual dashboard
  // We compare user.role (e.g. "Dispatcher") with allowedRoles (e.g. ["Admin"])
  if (!allowedRoles.includes(user.role)) {
    const correctPath = `/app/${user.id}/${user.role.toLowerCase()}/dashboard`;
    return <Navigate to={correctPath} replace />;
  }

  // 4. Wrong ID? -> Fix the URL to their own ID
  // Prevents User A from typing User B's ID in the URL
  if (id && id !== user.id) {
    const correctPath = `/app/${user.id}/${user.role.toLowerCase()}/dashboard`;
    return <Navigate to={correctPath} replace />;
  }

  // 5. Everything is OK -> Render the Page
  return children;
}
