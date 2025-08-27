import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import CoursesPage from "./CoursesPage";
import CourseDetailPage from "./CourseDetailPage";
import TeacherResultsPage from "./TeacherResultsPage";
import { useAuth } from "../auth/AuthContext";

export default function TeacherDashboard() {
  const { user } = useAuth();

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-100 p-4 space-y-4">
        <h2 className="font-bold mb-4">Menu Enseignant</h2>
        <Link to="courses" className="block btn btn-sm btn-outline w-full">
          📚 Mes Cours
        </Link>
        <Link to="results/1" className="block btn btn-sm btn-outline w-full">
          📊 Résultats
        </Link>
      </aside>

      {/* Zone de contenu */}
      <main className="flex-1 p-6">
        <Routes>
          <Route path="courses" element={<CoursesPage filterByTeacherId={user?.id} />} />
          <Route path="courses/:courseId" element={<CourseDetailPage user={user} />} />
          <Route path="results/:courseId" element={<TeacherResultsPage />} />
        </Routes>
      </main>
    </div>
  );
}
