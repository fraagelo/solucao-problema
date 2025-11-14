import React from 'react';
import NavBar from '../components/NavBar'; // Importar o NavBar para esta página

const MatchesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      {/* O pt-16 é para compensar a altura do NavBar fixo */}
      <div className="pt-16 p-8 text-center max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-indigo-700 mb-4">
          Matches & Chat
        </h1>
        <p className="text-gray-600">
          Esta tela mostrará seus matches ativos e a interface de chat.
        </p>
        
        {/* Placeholder do Conteúdo */}
        <div className="mt-10 bg-white p-6 rounded-lg shadow border border-indigo-100">
          <p className="font-medium text-lg text-indigo-500">
            [Lista de Matches e Conversas virão aqui]
          </p>
          <p className="mt-2 text-sm text-gray-400">
            *Lembre-se de sempre incluir o NavBar em todas as rotas da aplicação autenticada.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MatchesPage;