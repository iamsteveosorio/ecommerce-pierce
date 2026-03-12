import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('pierce_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('pierce_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('pierce_user');
    }
  }, [user]);

  const login = (email) => {
    setUser({
      name: 'Usuario Pierce',
      email: email,
      role: 'Cliente VIP',
      avatar: 'https://i.pravatar.cc/150?img=11',
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
