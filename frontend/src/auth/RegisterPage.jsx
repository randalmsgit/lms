import React, { useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const { register, loading, user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  // Redirection après inscription si user connecté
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
    const result = await register(name, email, password);
    if (!result.success) {
      setErr(result.message);
    }
    // Ne pas faire navigate() ici — il sera géré dans le useEffect ci-dessus
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm p-8 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Inscription</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
            placeholder="Nom"
            value={name} onChange={e => setName(e.target.value)} required
          />
          <input
            type="email"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
            placeholder="E-mail"
            value={email} onChange={e => setEmail(e.target.value)} required
          />
          <input
            type="password"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
            placeholder="Mot de passe"
            value={password} onChange={e => setPassword(e.target.value)} required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            S'inscrire
          </button>
        </form>
        {err && <div className="text-red-600 mt-4">{err}</div>}
        <div className="text-center mt-4">
          <a href="/login" className="text-blue-600 hover:underline">Déjà inscrit ? Connexion</a>
        </div>
      </div>
    </div>
  );
}