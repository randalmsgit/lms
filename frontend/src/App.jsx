import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import Navbar from "./components/Navbar";
import TeacherDashboard from "./pages/TeacherDashboard";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        
         <Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />
  <Route path="/teacher-dashboard/*" element={<TeacherDashboard />} />
</Routes>

          {/* Exemple: tu peux mettre la home ici */}
          {/* <Route path="/" element={<HomePage />} /> */}
        
      </Router>
    </AuthProvider>
  );
}
