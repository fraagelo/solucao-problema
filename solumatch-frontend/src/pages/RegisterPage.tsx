import React from 'react';
// 1. Importar o Link do react-router-dom
import { Link } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  return (
    <div className="p-8 text-center min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Crie seu Perfil SoluMatch</h1>

      {/* Aqui ficaria o formulário de cadastro */}
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-xl">
        <h2 className="text-2xl font-semibold mb-6">Criar Conta</h2>
        
        {/* Placeholder do formulário */}
        <p className="text-gray-500 mb-8">
          [Campos para Cadastro de Usuário virão aqui]
        </p>

        {/* 2. Link para a página de Login */}
        <p className="text-sm text-gray-600">
          Já tem uma conta?{' '}
          <Link 
            to="/" // O path "/" leva à LoginPage
            className="text-indigo-600 hover:text-indigo-500 font-medium transition duration-150 ease-in-out"
          >
            Faça login
          </Link>
        </p>
      </div>

    </div>
  );
};

export default RegisterPage;