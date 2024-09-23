import { useState, useEffect } from "react";
import api from "../api";
import getToken from "./helper";

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        //Verificar que el usuario este autenticado
        const token = getToken();
        const response = await api.get("/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(response.data.user);
      } catch (error) {
        console.log('estoy aqui en auhcontext');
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
