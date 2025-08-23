import React, { useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login, loading, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.role === "admin") navigate("/admin/dashboard", { replace: true });
      else if (user.role === "teacher") navigate("/courses", { replace: true });
      else navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const result = await login(email, password);
    if (!result.success) setErr(result.message);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 via-violet-100 to-indigo-200">
      <div className="w-full max-w-md p-8 bg-white/90 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-extrabold text-center text-indigo-800 mb-2">Connexion</h2>
        <p className="text-center text-gray-500 mb-6">Accédez à votre espace personnel</p>
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md hover:bg-indigo-700 transition"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
        {err && <div className="text-red-600 text-center mt-4">{err}</div>}
        <div className="text-center mt-6">
          <Link to="/register" className="text-indigo-600 hover:underline font-semibold">
            Pas de compte ? S'inscrire
          </Link>
        </div>
      </div>
    </div>
  );
}