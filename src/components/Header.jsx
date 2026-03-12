import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export const Header = ({ onSearch, onNavigate }) => {
  const { cart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  return (
    <header className="header">
      <div className="logo" onClick={() => onNavigate('home')}>
        Pierce Store
      </div>

      <input
        type="text"
        placeholder="Buscar productos..."
        onChange={(e) => onSearch(e.target.value)}
      />

      <nav>
        <ul>
          <li onClick={() => onNavigate('home')}>Inicio</li>
          {user ? (
            <li onClick={() => onNavigate('profile')}>Mi Perfil</li>
          ) : (
            <li onClick={() => onNavigate('login')}>Iniciar Sesión</li>
          )}
        </ul>
      </nav>

      <div className="cart-status">
        🛒 <span>{cart.length}</span>
      </div>
    </header>
  );
};
