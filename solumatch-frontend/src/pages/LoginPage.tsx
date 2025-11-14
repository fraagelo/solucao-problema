import React from 'react';
// 1. Importar Link e useNavigate
import { Link, useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  // 2. Chamar o hook useNavigate
  const navigate = useNavigate();

  // 3. Função que simula o login e redireciona
  const handleLogin = () => {
    // --- LÓGICA DE AUTENTICAÇÃO VIRÁ AQUI MAIS TARDE ---
    
    // Por enquanto, apenas simulamos que o login foi bem-sucedido
    console.log("Login simulado com sucesso!");
    
    // 4. Redirecionar o usuário para a tela principal de swipe
    navigate('/swipe');
  };

  return (
    <div className="p-8 text-center min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Bem-vindo(a) ao SoluMatch</h1>
      
      <div className="w-full max-w-sm bg-gray-50 p-8 rounded-lg shadow-xl border border-gray-200">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Fazer Login</h2>
        
        {/* Placeholder: Campos de Login */}
        <div className="mb-6">
          <input 
            type="email" 
            placeholder="E-mail" 
            className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          />
          <input 
            type="password" 
            placeholder="Senha" 
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          />
        </div>

        {/* Botão de Login que chama a função de redirecionamento */}
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition duration-300 ease-in-out shadow-lg mb-4"
        >
          Entrar (Simular Login)
        </button>

        {/* Link para a página de Registro */}
        <p className="text-sm text-gray-600 mt-4">
          Novo no SoluMatch?{' '}
          <Link 
            to="/register" 
            className="text-indigo-600 hover:text-indigo-500 font-medium transition duration-150 ease-in-out"
          >
            Crie uma conta
          </Link>
        </p>
      </div>

    </div>
  );
};

export default LoginPage;