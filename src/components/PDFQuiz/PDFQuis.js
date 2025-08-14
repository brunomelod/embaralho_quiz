// PDFQuiz.js
import React, { useState, useCallback } from 'react';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/build/pdf.worker.js';

// Importações locais
import { parsePdfText, shuffleArray } from './quizUtils';
import { FileUploadScreen } from './components/PDFQuiz/components/FileUploadScreen';
import { QuizQuestion } from './components/PDFQuiz/components/QuizQuestion';
import { QuizFinishedScreen } from './components/PDFQuiz/components/QuizFinishedScreen';
import './PDFQuiz.css';

// Configuração do worker do PDF.js
GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${getDocument().version}/pdf.worker.min.js`;

// Constantes para os estados do jogo, evitando erros de digitação
const GAME_STATE = {
  IDLE: 'idle',
  LOADING: 'loading',
  LOADED: 'loaded',
  PLAYING: 'playing',
  FINISHED: 'finished',
};

const PDFQuiz = () => {
  const [questions, setQuestions] = useState([]);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [gameState, setGameState] = useState(GAME_STATE.IDLE);

  // Função para processar o arquivo PDF
  const handleFileChange = useCallback(async (event) => {
    const file = event.target.files[0];
    if (!file || file.type !== 'application/pdf') {
      setError('Por favor, selecione um arquivo PDF válido.');
      return;
    }

    setGameState(GAME_STATE.LOADING);
    setError('');
    setFileName(file.name);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await getDocument(new Uint8Array(arrayBuffer)).promise;
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map(item => item.str).join(' ') + '\n';
      }

      const parsed = parsePdfText(fullText);
      if (parsed.length > 0) {
        setQuestions(parsed);
        setGameState(GAME_STATE.LOADED);
      } else {
        setError('Nenhuma pergunta válida encontrada no PDF. Verifique o formato.');
        setGameState(GAME_STATE.IDLE);
      }
    } catch (err) {
      console.error("Erro ao processar PDF:", err);
      setError('Ocorreu um erro ao ler o arquivo PDF.');
      setGameState(GAME_STATE.IDLE);
    }
  }, []);

  // Inicia ou reinicia o quiz
  const startQuiz = useCallback(() => {
    setShuffledQuestions(shuffleArray([...questions]));
    setCurrentQuestionIndex(0);
    setGameState(GAME_STATE.PLAYING);
  }, [questions]);

  // Avança para a próxima pergunta ou finaliza o quiz
  const handleNextQuestion = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setGameState(GAME_STATE.FINISHED);
    }
  };

  // Renderiza o conteúdo com base no estado do jogo
  const renderContent = () => {
    switch (gameState) {
      case GAME_STATE.IDLE:
      case GAME_STATE.LOADING:
        return (
          <FileUploadScreen
            onFileChange={handleFileChange}
            isLoading={gameState === GAME_STATE.LOADING}
            error={error}
          />
        );
      case GAME_STATE.LOADED:
        return (
          <div className="loaded-screen">
            <p className="info-text">✅ Arquivo <strong>{fileName}</strong> carregado!</p>
            <p>{questions.length} perguntas encontradas.</p>
            <button onClick={startQuiz} className="quiz-button primary">
              🚀 Embaralhar e Iniciar
            </button>
          </div>
        );
      case GAME_STATE.PLAYING:
        return (
          <QuizQuestion
            question={shuffledQuestions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={shuffledQuestions.length}
            onNext={handleNextQuestion}
          />
        );
      case GAME_STATE.FINISHED:
        return <QuizFinishedScreen onRestart={startQuiz} />;
      default:
        return null;
    }
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1>🔮 Quiz Generator</h1>
        <p>Transforme seus PDFs de perguntas em um quiz interativo!</p>
      </header>
      <main className="quiz-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default PDFQuiz;