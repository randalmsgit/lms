/* import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";

import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';

import CoursesPage from "./pages/CoursesPage";
import CourseNewPage from "./pages/CourseNewPage";
import CourseEditPage from "./pages/CourseEditPage";
import CourseDetailPage from "./pages/CourseDetailPage";



export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
  path="/student-dashboard"
  element={
    <PrivateRoute allowedRoles={["student"]}>
      <StudentDashboard />
    </PrivateRoute>
  }
/>
<Route
  path="/teacher-dashboard"
  element={
    <PrivateRoute allowedRoles={["teacher"]}>
      <TeacherDashboard />
    </PrivateRoute>
  }
/>
<Route
  path="/admin-dashboard"
  element={
    <PrivateRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </PrivateRoute>
  }
/>
<Route path="/courses" element={<CoursesPage />} />
<Route path="/courses/new" element={<CourseNewPage />} />
<Route path="/courses/:id" element={<CourseDetailPage />} />
<Route path="/courses/:id/edit" element={<CourseEditPage />} />
<Route path="/" element={<HomePage />} />
         
          <Route path="/" element={<div className="text-center mt-10 text-2xl">Bienvenue sur votre application !</div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
} */

  import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";

import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';

import CoursesPage from "./pages/CoursesPage";
import CourseNewPage from "./pages/CourseNewPage";
import CourseEditPage from "./pages/CourseEditPage";
import CourseDetailPage from "./pages/CourseDetailPage";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Non protected routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Courses accessible à tous (adaptent l'affichage selon le rôle) */}
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/new" element={
            <PrivateRoute allowedRoles={["teacher"]}>
              <CourseNewPage />
            </PrivateRoute>
          } />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/courses/:id/edit" element={
            <PrivateRoute allowedRoles={["teacher"]}>
              <CourseEditPage />
            </PrivateRoute>
          } />

          {/* Dashboards par rôle */}
          <Route
            path="/student-dashboard"
            element={
              <PrivateRoute allowedRoles={["student"]}>
                <StudentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/teacher-dashboard"
            element={
              <PrivateRoute allowedRoles={["teacher"]}>
                <TeacherDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <PrivateRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          {/* 404 fallback */}
          <Route path="*" element={<div className="text-center mt-10 text-2xl text-red-600">404 - Page non trouvée</div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}