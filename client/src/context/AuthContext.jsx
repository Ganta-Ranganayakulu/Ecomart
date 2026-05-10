import React, { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);

const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('ecomartUser') || 'null');
  } catch (error) {
    localStorage.removeItem('ecomartUser');
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getSavedUser);

  const login = async (form) => {
    const { data } = await api.post('/auth/login', form);
    localStorage.setItem('ecomartUser', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (form) => {
    const { data } = await api.post('/auth/register', form);
    localStorage.setItem('ecomartUser', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('ecomartUser');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
