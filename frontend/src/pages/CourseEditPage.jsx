/*import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function CourseEditPage() {
  const { user } = useAuth();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/courses/${id}`)
      .then(res => res.json())
      .then(course => {
        setTitle(course.title);
        setDescription(course.description);
      });
  }, [id]);

  if (user?.role !== "teacher") return <div className="p-8 text-center text-red-600">Accès refusé</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const res = await fetch(`http://localhost:3000/courses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    if (res.ok) navigate("/courses");
    else setErr("Erreur lors de la modification du cours");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-violet-100 to-indigo-200">
      <div className="w-full max-w-lg bg-white/90 rounded-2xl shadow-2xl p-8">
        <h2 className="text-2xl font-extrabold text-indigo-800 mb-6 text-center">
          Modifier le cours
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
            Enregistrer les modifications
          </button>
        </form>
        {err && <div className="text-red-600 text-center mt-4">{err}</div>}
      </div>
    </div>
  );
} */

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function CourseEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await fetch(`http://localhost:3000/courses/${id}`);
      const data = await res.json();
      setTitle(data.title || "");
      setDescription(data.description || "");
    };
    fetchCourse();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (file) formData.append("file", file);

    const res = await fetch(`http://localhost:3000/courses/${id}`, {
      method: "PUT",
      body: formData,
    });

    if (res.ok) {
      navigate(`/courses/${id}`);
    } else {
      setErr("Erreur lors de la modification du cours");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white/90 p-8 rounded-2xl shadow-xl">
      <h1 className="text-2xl font-bold mb-4 text-indigo-700">✏️ Modifier le cours</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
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
        <input
          type="file"
          className="file-input file-input-bordered w-full"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit" className="btn btn-primary w-full">
          Sauvegarder
        </button>
        {err && <div className="text-red-600">{err}</div>}
      </form>
    </div>
  );
}
