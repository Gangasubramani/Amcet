import React from "react";
import { Navigate } from "react-router-dom";

// children = the page component you want to show
// role = "student" or "staff"
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // If no token, redirect to login
    return <Navigate to={`/login/${role}`} />;
  }

  try {
    // Decode JWT payload
    const payload = JSON.parse(atob(token.split(".")[1]));
    const userRole = payload.role;

    if (userRole !== role) {
      // Role does not match → redirect
      return <Navigate to={`/login/${role}`} />;
    }

    // Role matches → render the page
    return children;
  } catch (err) {
    // Invalid token → redirect
    return <Navigate to={`/login/${role}`} />;
  }
};

export default ProtectedRoute;