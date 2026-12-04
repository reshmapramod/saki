import { createContext, useContext, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('saki_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('saki_token')));

  useEffect(() => {
    const token = localStorage.getItem('saki_token');
    if (!token) {
      setLoading(false);
      return;
    }

    axiosClient
      .get('/auth/me')
      .then((res) => {
        const loadedUser = res.data?.data?.user || null;
        setUser(loadedUser);
        if (loadedUser) {
          localStorage.setItem('saki_user', JSON.stringify(loadedUser));
        }
      })
      .catch(() => {
        localStorage.removeItem('saki_token');
        localStorage.removeItem('saki_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const res = await axiosClient.post('/auth/login', { email, password });
    const { user: loggedUser, token } = res.data.data;
    localStorage.setItem('saki_token', token);
    localStorage.setItem('saki_user', JSON.stringify(loggedUser));
    setUser(loggedUser);
    return loggedUser;
  }

  async function register({ fullName, email, phone, password }) {
    const res = await axiosClient.post('/auth/register', { fullName, email, phone, password });
    const { user: createdUser, token } = res.data.data;
    localStorage.setItem('saki_token', token);
    localStorage.setItem('saki_user', JSON.stringify(createdUser));
    setUser(createdUser);
    return createdUser;
  }

  function logout() {
    localStorage.removeItem('saki_token');
    localStorage.removeItem('saki_user');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
