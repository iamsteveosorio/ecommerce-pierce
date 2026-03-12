import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const Profile = ({ onNavigate }) => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return <div>No tienes acceso.</div>;

  return (
    <div className="profile-container">
      <h2>Mi Perfil</h2>
      <div className="profile-card">
        <img src={user.avatar} alt="Avatar" className="avatar" />
        <div className="profile-info">
          <p>
            <strong>Nombre:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Membresía:</strong> {user.role}
          </p>
        </div>
      </div>
      <button
        className="btn-secondary mt-1"
        onClick={() => {
          logout();
          onNavigate('home');
        }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
};
