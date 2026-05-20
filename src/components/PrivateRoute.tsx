import React from "react";
import { useAuth } from "../context/AuthContext";

interface PrivateRouteProps {
  children: React.ReactNode;
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
        <p className="text-gray-600 text-sm">Cargando...</p>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white border border-gray-300 rounded p-6 shadow-sm max-w-sm w-full text-center">
          <h2 className="text-lg font-bold text-red-600 mb-2">Acceso Restringido</h2>
          <p className="text-sm text-gray-700 mb-4 font-medium font-sans">Debo logearme para acceder a esta ruta.</p>
          <button
            onClick={() => { window.location.pathname = "/"; }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-4 rounded text-sm cursor-pointer"
          >
            Ir al Login
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default PrivateRoute;

