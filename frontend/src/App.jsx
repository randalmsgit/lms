import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import Navbar from "./components/Navbar";

// ...import your pages
// import DashboardPage from "./dashboard/DashboardPage";
// import AdminDashboard from "./admin/AdminDashboard";
// import CoursesListPage from "./courses/CoursesListPage";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} /> */}
          {/* <Route path="/admin/dashboard" element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} /> */}
          {/* <Route path="/courses" element={<PrivateRoute role="teacher"><CoursesListPage /></PrivateRoute>} /> */}
          {/* ...autres routes */}
          {/* <Route path="/" element={<HomePage />} /> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}