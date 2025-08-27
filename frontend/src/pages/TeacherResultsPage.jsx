import { useEffect, useState } from "react";
//import AssignmentSubmissions from "./AssignmentSubmissions";
//import QuizSubmissions from "./QuizSubmissions";

export default function TeacherResultsPage({ courseId }) {
  const [assignments, setAssignments] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    fetch(`/assignments?courseId=${courseId}`)
      .then(res => res.json())
      .then(setAssignments);

    fetch(`/quizzes?courseId=${courseId}`)
      .then(res => res.json())
      .then(setQuizzes);

    fetch(`/courses/${courseId}/progress`)
      .then(res => res.json())
      .then(setProgress);
  }, [courseId]);

return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-indigo-800">Résultats des étudiants</h1>

      <section>
        <h2 className="text-xl font-semibold">📂 Devoirs rendus</h2>
        {assignments.map(a => (
          <AssignmentSubmissions key={a.id} assignment={a} />
        ))}
      </section>

      <section>
        <h2 className="text-xl font-semibold">📝 Scores Quiz</h2>
        {quizzes.map(q => (
          <QuizSubmissions key={q.id} quiz={q} />
        ))}
      </section>

      <section>
        <h2 className="text-xl font-semibold">📊 Progression</h2>
        {progress.map(p => (
          <div key={p.studentId}>
            Étudiant {p.studentId} : {Math.round(p.progress)}%
          </div>
        ))}
      </section>
    </div>
  );
}

function AssignmentSubmissions({ assignment }) {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    fetch(`/assignments/${assignment.id}/submissions`)
      .then(res => res.json())
      .then(setSubs);
  }, [assignment.id]);

  return (
    <div className="p-3 bg-indigo-50 rounded-lg mb-3">
      <h3 className="font-semibold">{assignment.title}</h3>
      <ul>
        {subs.map(s => (
          <li key={s.id}>
            {s.student.name} → <a href={s.fileUrl} download>Télécharger</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuizSubmissions({ quiz }) {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    fetch(`/quizzes/${quiz.id}/submissions`)
      .then(res => res.json())
      .then(setSubs);
  }, [quiz.id]);

  return (
    <div className="p-3 bg-green-50 rounded-lg mb-3">
      <h3 className="font-semibold">{quiz.title}</h3>
      <ul>
        {subs.map(s => (
          <li key={s.id}>
            {s.student.name} → Score: {s.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

