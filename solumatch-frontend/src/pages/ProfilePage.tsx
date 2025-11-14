import React from 'react';
import NavBar from '../components/NavBar'; // Importar o NavBar para esta página

const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />

      {/* O pt-16 é para compensar a altura do NavBar fixo */}
      <div className="pt-16 p-8 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Configurações e Perfil
        </h1>
        <p className="text-gray-600">
          Aqui o usuário poderá editar seu perfil (Problema ou Solução) e sair da conta.
        </p>

        {/* Placeholder do Conteúdo */}
        <div className="mt-10 bg-white p-6 rounded-lg shadow border border-gray-200">
          <p className="font-medium text-lg text-gray-700">
            [Formulário de Edição de Perfil e Botão de Logout virão aqui]
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;