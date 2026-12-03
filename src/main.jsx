// src/main.jsx: punto de entrada de la aplicación
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PrimeReactProvider } from 'primereact/api';
// Tema verde de PrimeReact y librería de íconos
import 'primereact/resources/themes/lara-light-green/theme.css';
import 'primeicons/primeicons.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
      <App />
    </PrimeReactProvider>
  </StrictMode>,
);