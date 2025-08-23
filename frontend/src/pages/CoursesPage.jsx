import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function CoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    setLoading(true);
    let url = "http://localhost:3000/courses";
    if (user?.role === "teacher") url += "?mine=1"; // à adapter selon ton backend
    const res = await fetch(url);
    const data = await res.json();
    setCourses(data);
    setLoading(false);
  };

  useEffect(() => {
    if (user) fetchCourses();
  }, [user]);

  return (
    <div className="container mx-auto py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-800">Cours</h1>
        {user?.role === "teacher" && (
          <Link to="/courses/new" className="btn btn-primary rounded-full">Ajouter un cours</Link>
        )}
      </div>
      {loading ? (
        <div className="text-center text-gray-500 py-12">Chargement...</div>
      ) : courses.length === 0 ? (
        <div className="text-center text-gray-500 py-12">Aucun cours pour le moment.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <div key={course.id} className="card bg-white shadow-xl p-6 rounded-2xl flex flex-col">
              <h2 className="text-xl font-bold text-indigo-700 mb-2">{course.title}</h2>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <div className="flex-1"></div>
              <div className="flex justify-end gap-2">
                <Link to={`/courses/${course.id}`} className="btn btn-outline btn-primary btn-sm">Voir</Link>
                {user?.role === "teacher" && (
                  <>
                    <Link to={`/courses/${course.id}/edit`} className="btn btn-outline btn-secondary btn-sm">Éditer</Link>
                    <DeleteCourseButton courseId={course.id} onDelete={fetchCourses} />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Bouton de suppression avec confirmation
function DeleteCourseButton({ courseId, onDelete }) {
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    if (!window.confirm("Supprimer ce cours ?")) return;
    setLoading(true);
    await fetch(`http://localhost:3000/courses/${courseId}`, { method: "DELETE" });
    setLoading(false);
    onDelete && onDelete();
  };
  return (
    <button
      className="btn btn-outline btn-error btn-sm"
      onClick={handleDelete}
      disabled={loading}
    >
      {loading ? "Suppression..." : "Supprimer"}
    </button>
  );
}