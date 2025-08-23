/*import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function CourseNewPage() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  if (user?.role !== "teacher") return <div className="p-8 text-center text-red-600">Accès refusé</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const res = await fetch("http://localhost:3000/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    if (res.ok) navigate("/courses");
    else setErr("Erreur lors de la création du cours");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-violet-100 to-indigo-200">
      <div className="w-full max-w-lg bg-white/90 rounded-2xl shadow-2xl p-8">
        <h2 className="text-2xl font-extrabold text-indigo-800 mb-6 text-center">
          Ajouter un cours
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full px-4 py-3 border border-indigo-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
            placeholder="Titre du cours"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          <textarea
            className="w-full px-4 py-3 border border-indigo-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg resize-none"
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={4}
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md hover:bg-indigo-700 transition"
          >
            Ajouter le cours
          </button>
        </form>
        {err && <div className="text-red-600 text-center mt-4">{err}</div>}
      </div>
    </div>
  );
} */

 import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000";

export default function CourseNewPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [resourceType, setResourceType] = useState("pdf");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("resourceType", resourceType);
      if (file) formData.append("file", file);

      const res = await fetch(`${API_URL}/courses`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Erreur lors de la création du cours");
      }

      navigate("/courses"); // Redirige vers la liste des cours
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold text-indigo-700 mb-4">➕ Nouveau cours</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="input input-bordered w-full"
          placeholder="Titre du cours"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="input input-bordered w-full"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <select
          className="input input-bordered w-full"
          value={resourceType}
          onChange={(e) => setResourceType(e.target.value)}
        >
          <option value="pdf">📄 PDF</option>
          <option value="video">🎥 Vidéo</option>
          <option value="doc">📎 Document</option>
        </select>

        <input
          type="file"
          className="file-input file-input-bordered w-full"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <button type="submit" className="btn btn-success w-full">
          ✅ Créer le cours
        </button>

        {err && <div className="text-red-600">{err}</div>}
      </form>
    </div>
  );
}
