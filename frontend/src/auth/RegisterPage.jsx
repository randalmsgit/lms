import React, { useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const { register, loading, user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      console.log(user); // Vérifie le rôle ici dans la console
      if (user.role === "admin") navigate("/admin-dashboard");
      else if (user.role === "teacher") navigate("/teacher-dashboard");
      else navigate("/student-dashboard");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const result = await register(name, email, password, role);
    if (!result.success) setErr(result.message);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 via-violet-100 to-indigo-200">
      <div className="w-full max-w-md p-8 bg-white/90 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-extrabold text-center text-indigo-800 mb-2">Inscription</h2>
        <p className="text-center text-gray-500 mb-6">Créez votre compte pour rejoindre la plateforme</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            className="w-full px-4 py-3 border border-indigo-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
            placeholder="Nom"
            value={name} onChange={e => setName(e.target.value)} required
          />
          <input
            type="email"
            className="w-full px-4 py-3 border border-indigo-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
            placeholder="E-mail"
            value={email} onChange={e => setEmail(e.target.value)} required
          />
          <input
            type="password"
            className="w-full px-4 py-3 border border-indigo-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
            placeholder="Mot de passe"
            value={password} onChange={e => setPassword(e.target.value)} required
          />
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="w-full px-4 py-3 border border-indigo-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg bg-white"
          >
            <option value="student">Étudiant(e)</option>
            <option value="teacher">Enseignant(e)</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md hover:bg-indigo-700 transition"
          >
            {loading ? "Inscription..." : "S'inscrire"}
          </button>
        </form>
        {err && <div className="text-red-600 text-center mt-4">{err}</div>}
        <div className="text-center mt-6">
          <Link to="/login" className="text-indigo-600 hover:underline font-semibold">
            Déjà inscrit ? Connexion
          </Link>
        </div>
      </div>
    </div>
  );
}