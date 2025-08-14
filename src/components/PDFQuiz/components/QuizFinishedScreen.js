// src/components/PDFQuiz/components/QuizFinishedScreen.js

import React from 'react';

export const QuizFinishedScreen = ({ onRestart, onReset }) => (
  <div className="finished-screen">
    <h2 className="finished-title">🎉 Quiz Finalizado!</h2>
    <p className="info-text">Você respondeu todas as perguntas. Bom trabalho!</p>
    <div className="button-group">
        <button onClick={onRestart} className="quiz-button primary">
          🔄 Jogar Novamente
        </button>
        <button onClick={onReset} className="quiz-button secondary">
          🏠 Voltar ao Início
        </button>
    </div>
  </div>
);