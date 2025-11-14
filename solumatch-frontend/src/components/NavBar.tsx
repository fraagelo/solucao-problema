import React from 'react';
import { Link } from 'react-router-dom';

// Define a estrutura para os itens de navegação
interface NavItem {
  name: string;
  href: string;
  // Icone seria adicionado aqui
}

const navItems: NavItem[] = [
  // Link para a tela principal de Swiping (simulando a tela Home)
  { name: 'Swiping', href: '/swipe' },
  // Link para a tela de Matches / Chat
  { name: 'Matches/Chat', href: '/matches' }, 
  // Link para a tela de Perfil / Configurações
  { name: 'Perfil', href: '/profile' },      
];

const NavBar: React.FC = () => {
  return (
    // Estilo fixo no topo da tela com Tailwind
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo do SoluMatch */}
          <div className="flex-shrink-0">
            <Link to="/swipe" className="text-2xl font-bold text-indigo-600">
              SoluMatch
            </Link>
          </div>
          
          {/* Itens de Navegação */}
          <div className="flex space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                // Tailwind: Estiliza o link com hover
                className="text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150"
              >
                {item.name}
              </Link>
            ))}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default NavBar;