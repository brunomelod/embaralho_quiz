// src/components/PDFQuiz/quizUtils.js

/**
 * Analisa o texto extraído de um PDF e o transforma em um array de objetos de perguntas.
 * @param {string} text - O conteúdo completo do texto do PDF.
 * @returns {Array<Object>} Um array de perguntas, cada uma com questionText, options e correctAnswer.
 */
export const parsePdfText = (text) => {
  const questionRegex = /\d+\.\s.*?(?=\d+\.|$)/gs;
  const matches = text.match(questionRegex);
  if (!matches) return [];

  return matches.map(qBlock => {
    const questionMatch = qBlock.match(/^\d+\.\s(.*?)(?=A\))/s);
    const questionText = questionMatch ? questionMatch[1].trim() : '';

    const optionRegex = /([A-D])\)\s*(.*?)(?=(?:[A-D]\)|$))/gs;
    const options = [];
    let correctAnswer = '';
    let optMatch;
    while ((optMatch = optionRegex.exec(qBlock)) !== null) {
      let optionTextClean = optMatch[2].replace(/[•✓✔*]/g, '').trim();
      options.push(optionTextClean);
      
      if (/[•✓✔*]/.test(optMatch[2])) {
        correctAnswer = optionTextClean;
      }
    }

    return { questionText, options, correctAnswer };
  }).filter(q => q.questionText && q.options.length > 0 && q.correctAnswer);
};

/**
 * Embaralha um array criando uma cópia, sem modificar o original. Usa o algoritmo Fisher-Yates.
 * @param {Array<any>} array - O array a ser embaralhado.
 * @returns {Array<any>} Um novo array embaralhado.
 */
export const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};