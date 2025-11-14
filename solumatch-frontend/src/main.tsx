import { StrictMode } from 'react'; // Mantém o import original
import { createRoot } from 'react-dom/client'; // Mantém o import original
import './index.css';
import App from './App.tsx';
// 1. Importar BrowserRouter
import { BrowserRouter } from 'react-router-dom'; 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 2. Envolver a aplicação com BrowserRouter */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);