import React from 'react';
// 1. Importar o componente NavBar
import NavBar from '../components/NavBar'; 

const SwipePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* 2. Incluir a barra de navegação */}
      <NavBar />

      {/* 3. Adicionar padding-top para evitar que o conteúdo fique atrás do NavBar (h-16) */}
      <div className="pt-16 p-8 text-center">
        <h1 className="text-3xl font-bold text-blue-800">Tela de Matching Principal</h1>
        <p className="mt-4 text-blue-600">
          (Simulação: Aqui serão exibidos os cards de Problemas/Soluções para o match.)
        </p>

        {/* Placeholder para o conteúdo da página */}
        <div className="mt-10 bg-white p-6 rounded-lg shadow max-w-lg mx-auto">
            <h2 className="text-xl font-semibold mb-3">Card de Exemplo</h2>
            <p className="text-gray-700">Problema: Alto custo de logística no Sudeste.</p>
            <p className="text-gray-500 mt-2 text-sm">Pronto para dar o 'swipe'!</p>
        </div>
      </div>

    </div>
  );
};

export default SwipePage;