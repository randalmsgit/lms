import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-violet-100 to-indigo-200">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-6xl">
          {/* Texte */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-indigo-900 mb-8 leading-tight drop-shadow">
              Gérez vos cours<br className="hidden md:block" />et progrès <span className="text-primary">facilement</span><br />avec LMS Pro
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-10">
              Plateforme moderne pour étudiants et enseignants : suivi des cours, gestion des notes, notifications et bien plus encore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/register" className="btn btn-primary rounded-full px-8 py-3 text-lg shadow-lg hover:scale-105 transition-transform font-bold">
                Commencer
              </Link>
              <Link to="/login" className="btn btn-outline btn-primary rounded-full px-8 py-3 text-lg hover:scale-105 transition-transform font-bold">
                Déjà inscrit ?
              </Link>
            </div>
          </div>
          {/* Illustration */}
          <div className="flex-1 flex justify-center">
            <img
              src="/hero-dashboard.svg"
              alt="dashboard illustration"
              className="w-[380px] h-[320px] object-contain rounded-2xl shadow-2xl bg-white/70"
              loading="lazy"
              style={{ minWidth: 240 }}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer footer-center p-3 bg-white/80 text-gray-500 text-sm shadow-inner">
        © 2025 LMS Pro. Tous droits réservés.
      </footer>
    </div>
  );
}