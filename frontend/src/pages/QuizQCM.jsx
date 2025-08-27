import React, { useState } from 'react';

function QuizQCM({ quiz, user }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (qid, value) => {
    setAnswers(prev => ({ ...prev, [qid]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Score sur toutes les questions du quiz
  const score = quiz.questions.reduce((acc, q) => (
    acc + ((answers[q.id] === q.correctAnswer) ? 1 : 0)
  ), 0);

  return (
    <form onSubmit={handleSubmit} style={{marginBottom:'2rem'}}>
      <h3 className="font-bold mb-2">{quiz.title}</h3>
      <ul className="space-y-4">
        {quiz.questions.map(q => (
          <li key={q.id}>
            <div className="mb-2 font-semibold">{q.text}</div>
            {q.choices.map(choice => (
              <label key={choice} className="block">
                <input
                  type="radio"
                  name={`question-${q.id}-${quiz.id}`}
                  value={choice}
                  disabled={submitted}
                  checked={answers[q.id] === choice}
                  onChange={() => handleChange(q.id, choice)}
                />
                {choice}
              </label>
            ))}
            {submitted && (
              <div className={`mt-1 ${answers[q.id] === q.correctAnswer ? "text-green-600" : "text-red-600"}`}>
                {answers[q.id] === q.correctAnswer
                  ? "Bonne réponse !"
                  : `Mauvaise réponse. La bonne réponse : ${q.correctAnswer}`}
              </div>
            )}
          </li>
        ))}
      </ul>
      {!submitted && (
        <button className="btn btn-primary mt-4" type="submit">Valider mes réponses</button>
      )}
      {submitted && (
        <div className="mt-4 font-bold">
          Score : {score} / {quiz.questions.length}
        </div>
      )}
    </form>
  );
}

export default QuizQCM;