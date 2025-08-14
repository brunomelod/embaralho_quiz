// src/components/PDFQuiz/components/QuizQuestion.js

import React, { useState, useEffect } from 'react';

export const QuizQuestion = ({ question, currentIndex, totalQuestions, onNext, onReset }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    setShowAnswer(false);
    setSelectedAnswer(null);
  }, [question]);

  const handleOptionClick = (option) => {
    if (selectedAnswer) return;
    setSelectedAnswer(option);
  };

  const handleNext = () => {
    onNext();
  };

  return (
    <div className="quiz-playing">
      <div className="quiz-card-header">
        <p className="info-text">
          Pergunta {currentIndex + 1} de {totalQuestions}
        </p>
        <button onClick={onReset} className="quiz-reset-button">
          Sair e escolher outro quiz
        </button>
      </div>

      <div className="quiz-card">
        <p className="question-text">{question.questionText}</p>
        <ul className="options-list">
          {question.options.map((option, index) => {
            const isCorrect = option === question.correctAnswer;
            let className = 'option-item';

            if (showAnswer && isCorrect) {
              className += ' correct-answer';
            } else if (selectedAnswer === option) {
              className += isCorrect ? ' correct' : ' incorrect';
            }

            return (
              <li
                key={index}
                className={className}
                onClick={() => handleOptionClick(option)}
              >
                <strong>{String.fromCharCode(65 + index)})</strong> {option}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="button-group">
        <button
          onClick={() => setShowAnswer(true)}
          disabled={showAnswer || selectedAnswer}
          className="quiz-button secondary"
        >
          👀 Revelar Resposta
        </button>
        <button onClick={handleNext} className="quiz-button primary">
          Próxima Pergunta ➡️
        </button>
      </div>
    </div>
  );
};