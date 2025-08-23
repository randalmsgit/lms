import React, { useState } from "react";
import CoursesPage from "./CoursesPage";
import CourseDetailPage from "./CourseDetailPage";
import { useAuth } from "../auth/AuthContext";

export default function TeacherDashboard() {
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const { user } = useAuth();

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold text-indigo-800 mb-6">Tableau de bord Enseignant</h1>
      {!selectedCourseId ? (
        <CoursesPage
          onSelectCourse={setSelectedCourseId}
          filterByTeacherId={user?.id}
        />
      ) : (
        <>
          <button
            className="btn btn-sm btn-outline mb-4"
            onClick={() => setSelectedCourseId(null)}
          >
            ← Retour à mes cours
          </button>
          <CourseDetailPage id={selectedCourseId} />
        </>
      )}
    </div>
  );
}