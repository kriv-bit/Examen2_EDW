import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi, type User, type LoginDto } from "../api/auth";

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (dto: LoginDto) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Error al parsear el usuario almacenado:", e);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  const login = async (dto: LoginDto) => {
    setLoading(true);
    try {
      const res = await authApi.login(dto);
      if (res.success && res.data) {
        const { token: jwtToken, id, username, email, nombre, apellido, role } = res.data;
        const loggedUser: User = { id, username, email, nombre, apellido, role };

        localStorage.setItem("token", jwtToken);
        localStorage.setItem("user", JSON.stringify(loggedUser));

        setToken(jwtToken);
        setUser(loggedUser);
      } else {
        throw new Error(res.message || "Error al iniciar sesión.");
      }
    } catch (err: any) {
      console.error("Error en Login Context:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth debe utilizarse dentro de un AuthProvider");
  }
  return context;
};
