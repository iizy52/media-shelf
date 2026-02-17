import { useState, useCallback } from 'react';
import * as api from '../api/client.js';

export function useAuth() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    return token && username ? { token, username } : null;
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = useCallback(async (action, username, password) => {
    setError('');
    setLoading(true);
    try {
      const fn = action === 'register' ? api.register : api.login;
      const { data } = await fn(username, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      setUser({ token: data.token, username: data.username });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUser(null);
  }, []);

  return { user, error, loading, handleAuth, logout, setError };
}
