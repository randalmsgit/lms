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
    <nav className="bg-white shadow mb-6">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-blue-700">LMS</Link>
        <div className="space-x-4 flex items-center">
          {user && (
            <>
              <span className="text-gray-700">Bonjour, <b>{user.name}</b></span>
              {user.role === "admin" && (
                <Link to="/admin/dashboard" className="text-blue-700 hover:underline">Admin</Link>
              )}
              {user.role === "teacher" && (
                <Link to="/courses" className="text-blue-700 hover:underline">Mes cours</Link>
              )}
              <Link to="/dashboard" className="text-blue-700 hover:underline">Tableau de bord</Link>
              <button
                onClick={handleLogout}
                className="ml-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >Déconnexion</button>
            </>
          )}
          {!user && (
            <>
              <Link to="/login" className="text-blue-700 hover:underline">Connexion</Link>
              <Link to="/register" className="text-blue-700 hover:underline">Inscription</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}