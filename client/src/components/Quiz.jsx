import { useState } from 'react';
import { QUIZ_QUESTIONS, QUIZ_RESULTS, CONTACT } from '../data/constants';

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState({});
  const [result, setResult] = useState(null);

  const handleAnswer = (option) => {
    const nextScores = { ...scores };
    Object.entries(option.scores).forEach(([key, val]) => {
      nextScores[key] = (nextScores[key] || 0) + val;
    });

    if (current + 1 >= QUIZ_QUESTIONS.length) {
      const sorted = Object.entries(nextScores).sort((a, b) => b[1] - a[1]);
      const top = sorted[0]?.[0] || 'bank';
      setScores(nextScores);
      setResult(QUIZ_RESULTS[top]);
      setCurrent(QUIZ_QUESTIONS.length);
    } else {
      setScores(nextScores);
      setCurrent(current + 1);
    }
  };

  const reset = () => {
    setCurrent(0);
    setScores({});
    setResult(null);
  };

  const q = QUIZ_QUESTIONS[current];

  return (
    <section className="section section-alt" id="quiz">
      <div className="container">
        <div className="quiz-card">
          <h3>מבחן התאמה — 4 שאלות קצרות</h3>
          <p>גלו איזה מסלול השקעה מתאים לכם בערך — ואז דברו איתי לייעוץ מדויק.</p>

          {!result && q && (
            <div className="quiz-question">
              <h4>שאלה {current + 1} מתוך {QUIZ_QUESTIONS.length}: {q.q}</h4>
              <div className="quiz-options">
                {q.options.map((opt) => (
                  <button key={opt.text} type="button" className="quiz-option" onClick={() => handleAnswer(opt)}>
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="quiz-result">
              <h4>ההמלצה שלנו: {result.title}</h4>
              <p>{result.desc}</p>
              <p style={{ marginTop: '0.75rem' }}>
                <strong>זכרו:</strong> זה מבחן כללי — לייעוץ מדויק, דברו עם ידידיה.
              </p>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href={`tel:${CONTACT.phoneTel}`} className="btn btn-primary btn-sm">
                  התקשרו לידידיה
                </a>
                <button type="button" className="btn btn-sm" style={{ border: '2px solid var(--gray-200)', background: 'var(--white)' }} onClick={reset}>
                  נסו שוב
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
