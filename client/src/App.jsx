import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import InternDashboard from "./pages/InternDashboard.jsx";
import { AuthContext } from "./context/AuthContext.jsx";

export default function App() {
  const { user } = useContext(AuthContext);
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/login" />} />
      <Route path="/intern" element={user?.role === "intern" ? <InternDashboard /> : <Navigate to="/login" />} />
      <Route path="/" element={<Navigate to={user ? (user.role === "admin" ? "/admin" : "/intern") : "/login"} />} />
    </Routes>
  );
}
