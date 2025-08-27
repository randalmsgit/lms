import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import QuizQCM from './QuizQCM';
const API_URL = "http://localhost:3000";

export default function CourseDetailPage({ id: propId, user: propUser }) {
  const { id: routeId } = useParams();
  const { user: contextUser } = useAuth();
  const id = propId || routeId;
  const user = propUser || contextUser;

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`${API_URL}/courses/${id}`);
        if (!res.ok) throw new Error("Erreur lors du chargement du cours");
        const data = await res.json();
        setCourse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  console.log("USER:", user);

  if (loading) return <p>⏳ Chargement...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!course) return <p>Aucun cours trouvé.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold text-indigo-700 mb-2">{course.title}</h1>
      <p className="text-gray-700 mb-4">{course.description}</p>

      {course.fileUrl && (
        <div className="mt-4">
          {course.resourceType === "pdf" ? (
            <a href={`http://localhost:3000${course.fileUrl}`} target="_blank" rel="noreferrer" className="text-indigo-600 underline">📄 Voir le PDF</a>
          ) : course.resourceType === "video" ? (
            <video controls className="w-full rounded-xl shadow-md mt-2">
              <source src={`http://localhost:3000${course.fileUrl}`} type="video/mp4" />
              Votre navigateur ne supporte pas la vidéo.
            </video>
          ) : (
            <a href={`http://localhost:3000${course.fileUrl}`} target="_blank" rel="noreferrer" className="text-indigo-600 underline">📎 Télécharger la ressource</a>
          )}
        </div>
      )}

      {/* Formulaire upload réservé aux enseignants */}
      {user?.role === "teacher" && (
        <CourseUploadForm onAdded={() => window.location.reload()} />
      )}

      <div>
  <CourseAssignments courseId={id} user={user} />
  <CourseQuizzes courseId={id} user={user} />
  <CourseDiscussions courseId={id} user={user} />
  {user?.role === "student" && <CourseProgress courseId={id} userId={user.id} />}
</div>
    </div>
  );
}

// ... (ajoute ici les composants CourseUploadForm, CourseAssignments, CourseQuizzes, CourseDiscussions, CourseProgress)

/* -------------------------------------------------------------------------- */
/* ------------------------- FORM UPLOAD RESSOURCE -------------------------- */
/* -------------------------------------------------------------------------- */
//const API_URL = "http://localhost:3000";

function CourseUploadForm({ onAdded }) {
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

      const res = await fetch(`${API_URL}/courses/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Erreur lors de l'ajout du cours");
      }

      setTitle("");
      setDescription("");
      setFile(null);
      setResourceType("pdf");

      onAdded && onAdded();
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 bg-indigo-50 p-4 rounded-xl mb-6"
    >
      <input
        className="input input-bordered w-full"
        placeholder="Titre de la ressource"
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

      {/* Aperçu fichier si dispo */}
      {file && (
        <div className="text-sm text-gray-600">
          Fichier choisi : <strong>{file.name}</strong>
        </div>
      )}

      <button type="submit" className="btn btn-success w-full">
        ➕ Ajouter la ressource
      </button>

      {err && <div className="text-red-600">{err}</div>}
    </form>
  );
}

// ----- PROGRESSION -----
function CourseProgress({ courseId, userId }) {
  const [progress, setProgress] = useState(0);
  const [edit, setEdit] = useState(false);
  const [input, setInput] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:3000/progress/${userId}/${courseId}`)
      .then(res => res.json())
      .then(data => {
        setProgress(data.completion || 0);
        setInput(data.completion || 0);
      });
  }, [courseId, userId]);

  const handleSave = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:3000/progress/${userId}/${courseId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completion: input }),
    });
    setProgress(input);
    setEdit(false);
  };

  return (
    <div className="max-w-2xl mx-auto mb-8">
      <div className="mb-2 flex items-center gap-2">
        <span className="font-bold text-indigo-700">Progression :</span>
        <span>{progress} %</span>
        <button className="btn btn-xs btn-outline btn-primary ml-2" onClick={() => setEdit(e => !e)}>
          {edit ? "Annuler" : "Modifier"}
        </button>
      </div>
      <div className="w-full h-4 bg-indigo-100 rounded-full mb-2">
        <div className="h-4 bg-indigo-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
      </div>
      {edit && (
        <form className="flex items-center gap-2" onSubmit={handleSave}>
          <input
            type="number"
            min={0}
            max={100}
            className="input input-bordered input-xs w-20"
            value={input}
            onChange={e => setInput(Number(e.target.value))}
          />
          <button className="btn btn-xs btn-success" type="submit">Enregistrer</button>
        </form>
      )}
    </div>
  );
}

// ----- ASSIGNMENTS -----

  
   // ----- ASSIGNMENTS -----

function CourseAssignments({ courseId, user }) {
  const [assignments, setAssignments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchAssignments = async () => {
    try {
      const res = await fetch(`http://localhost:3000/assignments?courseId=${courseId}`);
      if (!res.ok) {
        setError("Erreur lors de la récupération des devoirs.");
        setAssignments([]);
        return;
      }
      const data = await res.json();
      console.log("ASSIGNMENTS:", data);
      setAssignments(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError("Erreur réseau.");
      setAssignments([]);
    }
  };

  useEffect(() => { fetchAssignments(); }, [courseId]);

  if (error) return <div className="text-red-600">{error}</div>;

  if (!Array.isArray(assignments) || assignments.length === 0) {
    return <div className="text-gray-500">Aucun devoir pour ce cours.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white/90 rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-indigo-700">Devoirs</h2>
        {user?.role === "teacher" && (
          <button className="btn btn-primary btn-sm rounded-full" onClick={() => setShowForm(v => !v)}>
            {showForm ? "Annuler" : "Ajouter"}
          </button>
        )}
      </div>
      {showForm && user?.role === "teacher" && (
        <AssignmentForm courseId={courseId} onAdded={fetchAssignments} />
      )}
      <ul className="space-y-3">
        {assignments.map(a => (
          <li
            key={a.id}
            className="p-4 rounded-xl bg-indigo-50 flex flex-col space-y-2"
          >
            <div>
              <span className="font-semibold">{a.title}</span>
              <div className="text-sm text-gray-600">{a.content}</div>
              {a.fileUrl && (
                <a
                  href={a.fileUrl}
                  download
                  className="text-indigo-600 underline text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📎 Voir/Télécharger le devoir
                </a>
              )}
            </div>

            {/* Partie étudiant : soumission */}
            {user?.role === "student" && (
              <StudentAssignmentSubmit
                assignmentId={a.id}
                onSubmitted={fetchAssignments}
              />
            )}

            {user?.role === "teacher" && (
              <DeleteAssignmentButton assignmentId={a.id} onDelete={fetchAssignments} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---- Formulaire étudiant pour soumettre ----
function StudentAssignmentSubmit({ assignmentId, onSubmitted }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");

  const handleFile = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) {
      setErr("Veuillez sélectionner un fichier.");
      return;
    }
    setLoading(true);
    setErr("");
    setSuccess("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("assignmentId", assignmentId);

    try {
      const res = await fetch(`http://localhost:3000/assignments/${assignmentId}/submit`, {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setSuccess("Devoir soumis avec succès !");
        setFile(null);
        onSubmitted && onSubmitted();
      } else {
        setErr("Erreur lors de la soumission.");
      }
    } catch (e) {
      setErr("Erreur réseau.");
    }
    setLoading(false);
  };

  return (
    <div className="mt-2">
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFile}
        className="mb-2"
      />
      <button
        className="btn btn-sm btn-success"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Envoi..." : "Soumettre"}
      </button>
      {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
      {success && <div className="text-green-600 text-sm mt-1">{success}</div>}
    </div>
  );
}

function AssignmentForm({ courseId, onAdded }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");

  const handleFile = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("courseId", courseId);
    if (file) formData.append("file", file);

    const res = await fetch("http://localhost:3000/assignments", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      setTitle("");
      setContent("");
      setFile(null);
      onAdded && onAdded();
    } else {
      setErr("Erreur lors de l'ajout");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mb-6">
      <input
        className="input input-bordered w-full"
        placeholder="Titre du devoir"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <textarea
        className="input input-bordered w-full min-h-[50px]"
        placeholder="Consignes/Contenu"
        value={content}
        onChange={e => setContent(e.target.value)}
        required
      />
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFile}
      />
      <button type="submit" className="btn btn-success w-full">Créer</button>
      {err && <div className="text-red-600">{err}</div>}
    </form>
  );
}

//export default AssignmentForm;

function DeleteAssignmentButton({ assignmentId, onDelete }) {
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    if (!window.confirm("Supprimer ce devoir ?")) return;
    setLoading(true);
    await fetch(`http://localhost:3000/assignments/${assignmentId}`, { method: "DELETE" });
    setLoading(false);
    onDelete && onDelete();
  };
  return (
    <button
      className="btn btn-error btn-xs ml-2"
      onClick={handleDelete}
      disabled={loading}
    >
      {loading ? "..." : "Supprimer"}
    </button>
  );
}

// ----- QUIZZES -----
function CourseQuizzes({ courseId, user }) {
  const [quizzes, setQuizzes] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchQuizzes = async () => {
    const res = await fetch(`http://localhost:3000/quizzes?courseId=${courseId}`);
    const data = await res.json();
  //setQuizzes(Array.isArray(data) ? data : []);
    const quizzesArray = Array.isArray(data[0]) ? data[0] : data;
  setQuizzes(quizzesArray);
  console.log("QUIZZES:", quizzesArray);
  };

  useEffect(() => { fetchQuizzes(); }, [courseId]);
  console.log("QUIZZES:", quizzes);

  return (
    <div className="max-w-2xl mx-auto bg-white/90 rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-indigo-700">Quizzes</h2>
        {user?.role === "teacher" && (
          <button className="btn btn-primary btn-sm rounded-full" onClick={() => setShowForm(v => !v)}>
            {showForm ? "Annuler" : "Ajouter"}
          </button>
        )}
      </div>
      {showForm && user?.role === "teacher" && (
        <QuizForm courseId={courseId} onAdded={fetchQuizzes} />
      )}
      {quizzes.length === 0 ? (
        <div className="text-gray-500">Aucun quiz pour ce cours.</div>
      ) : (
        user?.role === "student"
          ? quizzes.map(q => <QuizQCM key={q.id} quiz={q} user={user} />)
          : (
            <ul className="space-y-3">
              {quizzes.map(q => (
                <li key={q.id} className="p-4 rounded-xl bg-violet-50">
                  <div className="font-semibold mb-2">{q.title}</div>
                  <ul className="list-disc ml-5 text-sm mt-1">
                    {q.questions?.map((ques, i) => (
                      <li key={ques.id || i}>
                        <b>{ques.text}</b> <span className="text-gray-500">Réponse correcte : {ques.correctAnswer}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )
      )}
    </div>
  );
}

function QuizForm({ courseId, onAdded }) {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { text: "", choices: ["", "", ""], correctAnswer: "" }
  ]);
  const [err, setErr] = useState("");

  const setQuestion = (i, field, val) => {
    setQuestions(qs => {
      const qCopy = [...qs];
      qCopy[i] = { ...qCopy[i], [field]: val };
      return qCopy;
    });
  };
  const setChoice = (qi, ci, val) => {
    setQuestions(qs => {
      const qCopy = [...qs];
      const choices = [...qCopy[qi].choices];
      choices[ci] = val;
      qCopy[qi].choices = choices;
      return qCopy;
    });
  };
  const addQuestion = () => {
    setQuestions(qs => [...qs, { text: "", choices: ["", "", ""], correctAnswer: "" }]);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setErr("");
    const res = await fetch(`http://localhost:3000/quizzes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, courseId: Number(courseId), questions }),
    });
        const data = await res.json();
    console.log("API response:", data); // ← log la réponse
    if (res.ok) {
      setTitle(""); setQuestions([{ text: "", choices: ["", "", ""], correctAnswer: "" }]);
      if (onAdded) onAdded(); // <-- Rafraîchir la liste
    } else setErr("Erreur lors de l'ajout");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-6">
      <input
        className="input input-bordered w-full"
        placeholder="Titre du quiz"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      {questions.map((q, i) => (
        <div key={i} className="border rounded-xl p-2 mb-2 bg-gray-50">
          <input
            className="input input-bordered w-full mb-1"
            placeholder={`Question ${i + 1}`}
            value={q.text}
            onChange={e => setQuestion(i, "text", e.target.value)}
            required
          />
          <div className="flex flex-col gap-1">
            {q.choices.map((c, ci) => (
              <input
                key={ci}
                className="input input-bordered w-full"
                placeholder={`Choix ${ci + 1}`}
                value={c}
                onChange={e => setChoice(i, ci, e.target.value)}
                required
              />
            ))}
            <input
              className="input input-bordered w-full"
              placeholder="Réponse correcte"
              value={q.correctAnswer}
              onChange={e => setQuestion(i, "correctAnswer", e.target.value)}
              required
            />
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-secondary btn-sm" onClick={addQuestion}>Ajouter une question</button>
      <button type="submit" className="btn btn-success w-full">Créer le quiz</button>
      {err && <div className="text-red-600">{err}</div>}
    </form>
  );
}

function CourseDiscussions({ courseId, user }) {
  const [discussions, setDiscussions] = useState([]);
  const [newTopic, setNewTopic] = useState("");
  const [selectedDiscussion, setSelectedDiscussion] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const fetchDiscussions = async () => {
    try {
      const res = await fetch(`http://localhost:3000/discussions?courseId=${courseId}`);
      if (!res.ok) {
        setDiscussions([]); // ou afficher un message d'erreur
        return;
      }
      const data = await res.json();
      setDiscussions(Array.isArray(data) ? data : []);
    } catch (err) {
      setDiscussions([]); // ou afficher un message d'erreur
    }
  };

  const fetchMessages = async (discussionId) => {
    const res = await fetch(`http://localhost:3000/discussions/${discussionId}/messages`);
  const data = await res.json();
  setMessages(Array.isArray(data) ? data : []);
  };

  useEffect(() => { fetchDiscussions(); }, [courseId]);

  const handleAddTopic = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:3000/discussions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: newTopic, courseId }),
    });
    setNewTopic("");
    fetchDiscussions();
  };

  const handleAddMessage = async (e) => {
    e.preventDefault();
    if (!selectedDiscussion) return;
    await fetch(`http://localhost:3000/discussions/${selectedDiscussion.id}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: newMessage,
        userId: user?.id,
      }),
    });
    setNewMessage("");
    fetchMessages(selectedDiscussion.id);
  };

  return (
    <div className="bg-white/90 rounded-2xl shadow-xl p-6">
      {/* --- Liste des discussions --- */}
      {!selectedDiscussion ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-indigo-700">Discussions</h2>
          </div>

          {user?.role === "teacher" && (
            <form onSubmit={handleAddTopic} className="flex gap-2 mb-4">
              <input
                className="input input-bordered flex-1"
                placeholder="Nouveau sujet"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
              />
              <button className="btn btn-success" type="submit">Créer</button>
            </form>
          )}

          {Array.isArray(discussions) && discussions.length === 0 ? (
        <p className="text-gray-500">Aucune discussion pour ce cours.</p>
      ) : (
        <ul className="space-y-2">
  {Array.isArray(discussions) && discussions.map((d) => (
    <li
      key={d.id}
      className="p-3 rounded-lg bg-indigo-50 cursor-pointer hover:bg-indigo-100"
      onClick={() => {
        setSelectedDiscussion(d);
        fetchMessages(d.id);
      }}
    >
      <span className="font-semibold">{d.topic}</span>
    </li>
  ))}
</ul>
      )}
        </>
      ) : (
        /* --- Messages d’une discussion --- */
        <div>
          <button
            className="btn btn-sm btn-outline mb-4"
            onClick={() => setSelectedDiscussion(null)}
          >
            ← Retour aux discussions
          </button>

          <h3 className="text-lg font-bold mb-4">{selectedDiscussion.topic}</h3>

          <div className="space-y-3 mb-4">
  {Array.isArray(messages) && messages.length > 0 ? (
    messages.map((m) => (
      <div key={m.id} className="p-3 rounded bg-gray-100">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">{m.user?.name || "Anonyme"} :</span> {m.content}
        </p>
      </div>
    ))
  ) : (
    <div className="text-gray-500">Aucun message pour cette discussion.</div>
  )}
</div>

          <form onSubmit={handleAddMessage} className="flex gap-2">
            <input
              className="input input-bordered flex-1"
              placeholder="Votre message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button className="btn btn-primary" type="submit">Envoyer</button>
          </form>
        </div>
      )}
    </div>
  );
}

