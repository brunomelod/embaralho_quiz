// src/components/PDFQuiz/components/FileUploadScreen.js

import React from 'react';

export const FileUploadScreen = ({ onFileChange, isLoading, error }) => (
  <div className="file-upload-container">
    {error && <p className="error-text">{error}</p>}
    <label htmlFor="pdf-upload" className="file-input-label">
      {isLoading ? 'Processando PDF...' : '📤 Escolher PDF'}
    </label>
    <input
      id="pdf-upload"
      type="file"
      accept=".pdf"
      onChange={onFileChange}
      className="file-input"
      disabled={isLoading}
    />
    <p className="info-text">Selecione um arquivo para começar a mágica.</p>
  </div>
);