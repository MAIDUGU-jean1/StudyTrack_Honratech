import { useState } from 'react';
import './Quiz.css';

export function Quiz({ questions }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <div className="quiz-empty">
        <p>No quiz questions available for this topic.</p>
      </div>
    );
  }

  const handleSelect = (questionIndex, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const allAnswered = Object.keys(selectedAnswers).length === questions.length;

  return (
    <div className="quiz">
      <div className="quiz-questions">
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="quiz-question">
            <p className="quiz-question-text">
              <span className="quiz-question-number">{qIndex + 1}.</span> {q.question}
            </p>
            <div className="quiz-options">
              {q.options.map((option, oIndex) => {
                const isSelected = selectedAnswers[qIndex] === option;
                const isCorrect = q.correct_answer === option;
                const showCorrect = showResults && isCorrect;
                const showIncorrect = showResults && isSelected && !isCorrect;

                return (
                  <button
                    key={oIndex}
                    className={`quiz-option ${isSelected ? 'selected' : ''} ${showCorrect ? 'correct' : ''} ${showIncorrect ? 'incorrect' : ''}`}
                    onClick={() => !showResults && handleSelect(qIndex, option)}
                    disabled={showResults}
                  >
                    <span className="quiz-option-marker">
                      {showCorrect ? '✓' : showIncorrect ? '✗' : String.fromCharCode(65 + oIndex)}
                    </span>
                    <span className="quiz-option-text">{option}</span>
                  </button>
                );
              })}
            </div>
            {showResults && (
              <div className="quiz-explanation">
                <strong>Explanation:</strong> {q.explanation}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="quiz-actions">
        {!showResults ? (
          <button
            className="quiz-check-btn"
            onClick={checkAnswers}
            disabled={!allAnswered}
          >
            Check Answers
          </button>
        ) : (
          <button className="quiz-reset-btn" onClick={resetQuiz}>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}