import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    // Usa flexbox para centralizar o conteúdo na tela
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      
      <span className="text-8xl font-extrabold text-indigo-600">
        404
      </span>
      
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
        Página Não Encontrada
      </h1>
      
      <p className="mt-6 text-base leading-7 text-gray-600">
        Desculpe, não conseguimos encontrar a página que você está procurando.
      </p>
      
      <div className="mt-10 flex items-center justify-center gap-x-6">
        {/* Usa o componente <Link> para navegação interna, evitando o recarregamento da página */}
        <Link
          to="/"
          className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Voltar para a Página Inicial
        </Link>
      </div>
      
    </div>
  );
};

export default NotFound;