import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Importar todos os componentes de página (agora todos vêm de arquivos separados)
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SwipePage from './pages/SwipePage';
import MatchesPage from './pages/MatchesPage'; // NOVO
import ProfilePage from './pages/ProfilePage'; // NOVO
import NotFound from './pages/NotFound'; 

const App: React.FC = () => {
  return (
    <div className="font-sans">
      <Routes>
        {/* Rotas de Autenticação */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Rotas da Aplicação Autenticada */}
        <Route path="/swipe" element={<SwipePage />} />
        <Route path="/matches" element={<MatchesPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        
        {/* Rota 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;