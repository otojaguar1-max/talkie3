
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const rootElement = document.getElementById('root');

if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("Error crítico de TALKIE-RJ:", error);
    rootElement.innerHTML = `
      <div style="height: 100vh; background: #030712; color: white; display: flex; align-items: center; justify-content: center; text-align: center; font-family: sans-serif; padding: 20px;">
        <div>
          <h2 style="color: #22c55e; margin-bottom: 10px; font-weight: 800;">TALKIE-RJ</h2>
          <p style="opacity: 0.6; font-size: 14px;">Error en el módulo de carga. Esto suele deberse al caché del navegador.</p>
          <button onclick="window.location.reload(true)" style="margin-top: 25px; padding: 12px 24px; background: #22c55e; border: none; border-radius: 8px; color: black; font-weight: 900; cursor: pointer; text-transform: uppercase; letter-spacing: 1px;">FORZAR RECARGA</button>
        </div>
      </div>
    `;
  }
}
