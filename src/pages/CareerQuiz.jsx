import { useState } from 'react';
import careers from '../data/careers';
import './CareerQuiz.css';

const questions = [
  {
    id: 1,
    question: "What type of tasks do you enjoy the most?",
    options: [
      { answer: "Solving technical problems", category: "Technology" },
      { answer: "Creating visuals or artwork", category: "Design" },
      { answer: "Managing projects and people", category: "Marketing" },
      { answer: "Helping others emotionally", category: "Humanities" }
    ]
  },
  {
    id: 2,
    question: "Which activity excites you more?",
    options: [
      { answer: "Building apps or websites", category: "Technology" },
      { answer: "Drawing, designing or editing", category: "Design" },
      { answer: "Creating marketing campaigns", category: "Marketing" },
      { answer: "Listening and giving advice", category: "Humanities" }
    ]
  },
  {
    id: 3,
    question: "What are your strongest skills?",
    options: [
      { answer: "Logical thinking and coding", category: "Technology" },
      { answer: "Creativity and aesthetics", category: "Design" },
      { answer: "Communication and strategy", category: "Marketing" },
      { answer: "Empathy and listening", category: "Humanities" }
    ]
  },
  {
    id: 4,
    question: "What kind of work environment do you prefer?",
    options: [
      { answer: "Tech-focused and dynamic", category: "Technology" },
      { answer: "Flexible and artistic", category: "Design" },
      { answer: "Goal-oriented and social", category: "Marketing" },
      { answer: "Supportive and people-centric", category: "Humanities" }
    ]
  },
  {
    id: 5,
    question: "Choose your favorite subject area:",
    options: [
      { answer: "Computer Science", category: "Technology" },
      { answer: "Art or Design", category: "Design" },
      { answer: "Business Studies", category: "Marketing" },
      { answer: "Psychology or Sociology", category: "Humanities" }
    ]
  }
];

function CareerQuiz() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState([]);

  const handleOptionChange = (qId, category) => {
    setAnswers({ ...answers, [qId]: category });
  };

  const handleSubmit = () => {
    const scoreMap = {};
    Object.values(answers).forEach((cat) => {
      scoreMap[cat] = (scoreMap[cat] || 0) + 1;
    });

    const topCategories = Object.entries(scoreMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([cat]) => cat);

    const suggested = careers.filter(c => topCategories.includes(c.category));
    setResult(suggested);
  };

  return (
    <div className="quiz-container">
      <h2>Career Guidance Quiz</h2>
      {questions.map((q) => (
        <div key={q.id} className="question-block">
          <p><strong>{q.question}</strong></p>
          {q.options.map((opt, i) => (
            <label key={i} className="option-label">
              <input
                type="radio"
                name={`question-${q.id}`}
                onChange={() => handleOptionChange(q.id, opt.category)}
                checked={answers[q.id] === opt.category}
              />
              {opt.answer}
            </label>
          ))}
        </div>
      ))}

      <button className="submit-btn" onClick={handleSubmit}>Show Suggestions</button>

      {result.length > 0 && (
        <div className="result-section">
          <h3>Suggested Careers:</h3>
          {result.map(c => (
            <div key={c.id} className="career-result-card">
              <h4>{c.title}</h4>
              <p>{c.description}</p>
              <strong>Category:</strong> {c.category}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CareerQuiz;
