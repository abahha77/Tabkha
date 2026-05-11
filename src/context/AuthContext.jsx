import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    // Mock authentication - in production, call actual API
    const newUser = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      role: 'customer'
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return newUser;
  };

  const loginAdmin = (email, password) => {
    if (email === 'admin@tabkha.com' && password === 'admin123') {
      const adminUser = {
        id: 1,
        email,
        name: 'Admin',
        role: 'admin'
      };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return adminUser;
    }
    throw new Error('Invalid credentials');
  };

  const signup = (email, name, password) => {
    const newUser = {
      id: Date.now(),
      email,
      name,
      role: 'customer'
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loginAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
