import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';

/**
 * Objetivo: montar a aplicação React no elemento raiz do documento.
 * Parâmetros: nenhum.
 * Retorno: nenhum.
 * Regra de negócio: a aplicação é renderizada com modo estrito para ajudar na qualidade.
 */
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
