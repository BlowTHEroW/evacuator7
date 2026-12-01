import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ServicesPage from "./Services";
import RegionsPage from "./Regions";
import DashboardPage from "./Dashboard";
import PricingAdmin from "./PricingAdmin";
import ArticlesAdmin from "./ArticlesAdmin";
import RequestsAdmin from "./RequestsAdmin";
import RusPageAdmin from "./RusPageAdmin";
import Login from "./Login";

function Protected({ isAuthenticated, user, onLogout, children }) {
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return (
    <AdminLayout user={user} onLogout={onLogout}>
      {children}
    </AdminLayout>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    const user = localStorage.getItem("admin_user");
    if (token && user) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(user));
    }
    setReady(true);
  }, []);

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

  if (!ready) return null;

  const wrap = (node) => (
    <Protected isAuthenticated={isAuthenticated} user={currentUser} onLogout={handleLogout}>
      {node}
    </Protected>
  );

  return (
    <Routes>
      <Route
        path="login"
        element={
          isAuthenticated ? <Navigate to="/admin" replace /> : <Login onLogin={handleLogin} />
        }
      />
      <Route index element={wrap(<DashboardPage />)} />
      <Route path="dashboard" element={wrap(<DashboardPage />)} />
      <Route path="services" element={wrap(<ServicesPage getToken={getToken} />)} />
      <Route path="regions" element={wrap(<RegionsPage getToken={getToken} />)} />
      <Route path="pricing" element={wrap(<PricingAdmin getToken={getToken} />)} />
      <Route path="articles" element={wrap(<ArticlesAdmin getToken={getToken} />)} />
      <Route path="rus" element={wrap(<RusPageAdmin getToken={getToken} />)} />
      <Route path="requests" element={wrap(<RequestsAdmin getToken={getToken} />)} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
