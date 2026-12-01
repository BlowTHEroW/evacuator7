import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ServicesPage from "./Services";
import RegionsPage from "./Regions";
import DashboardPage from "./Dashboard";
import Login from "./Login";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (token, user) => {
    localStorage.setItem("admin_token", token);
    localStorage.setItem("admin_user", JSON.stringify(user));
    setIsAuthenticated(true);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const getToken = () => localStorage.getItem("admin_token");

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <AdminLayout user={currentUser} onLogout={handleLogout}>
              <DashboardPage setIsAuthenticated={setIsAuthenticated} />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route path="/services" element={<ServicesPage getToken={getToken} />} />
      <Route path="/regions" element={<RegionsPage getToken={getToken} />} />
      <Route path="/dashboard" element={<DashboardPage setIsAuthenticated={setIsAuthenticated} />} />
    </Routes>
  );
}