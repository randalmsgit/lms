import React from "react";
import { useAuth } from "../auth/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur shadow-md">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-indigo-700 tracking-tight hover:text-indigo-900 transition-colors">
          LMS Pro
        </Link>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden sm:inline text-gray-700">
                Bonjour, <b>{user.name}</b>
              </span>
              {user.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="btn btn-sm btn-outline btn-primary rounded-full"
                >
                  Admin
                </Link>
              )}
              {user.role === "teacher" && (
                <Link
                  to="/courses"
                  className="btn btn-sm btn-outline btn-primary rounded-full"
                >
                  Mes cours
                </Link>
              )}
              <Link
                to="/dashboard"
                className="btn btn-sm btn-outline btn-primary rounded-full"
              >
                Tableau de bord
              </Link>
              <button
                onClick={handleLogout}
                className="btn btn-sm btn-ghost rounded-full ml-2"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-sm btn-outline btn-primary rounded-full"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="btn btn-sm btn-primary rounded-full"
              >
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}