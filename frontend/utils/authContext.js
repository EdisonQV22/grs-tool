// useAuth.js
import { useState, useEffect } from 'react';
import api from '../api'; // Importa tu cliente HTTP o API

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Hacer una llamada a tu endpoint para verificar si el usuario está autenticado
        const response = await api.get('/auth/profile',
        {
            withCredentials: true
        });
        setUser(response.data.user);
      } catch (error) {
        // Si hay un error o el usuario no está autenticado, establecer user en null
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = async (credentials) => {
    // Lógica para iniciar sesión
  };

  const logout = async () => {
    // Lógica para cerrar sesión
  };

  return { user, loading, login, logout };
};

export default useAuth;
