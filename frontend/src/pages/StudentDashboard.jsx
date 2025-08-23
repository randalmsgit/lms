import React, { useState } from "react";
import CoursesPage from "./CoursesPage";
import CourseDetailPage from "./CourseDetailPage";

export default function StudentDashboard() {
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold text-indigo-800 mb-6">Tableau de bord Étudiant</h1>
      {!selectedCourseId ? (
        <CoursesPage onSelectCourse={setSelectedCourseId} />
      ) : (
        <>
          <button
            className="btn btn-sm btn-outline mb-4"
            onClick={() => setSelectedCourseId(null)}
          >
            ← Retour aux cours
          </button>
          <CourseDetailPage id={selectedCourseId} />
        </>
      )}
    </div>
  );
}