import { useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import PrivateRoute from './components/PrivateRoute'
import TicketsPage from './pages/TicketsPage'
import CreateTicketForm from './components/CreateTicketForm'

function App() {
  const { token, user, loading, logout } = useAuth();
  const path = window.location.pathname;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
        <p className="text-gray-600 text-sm">Cargando...</p>
      </div>
    );
  }

  // Simulación de ruta protegida (/protejida)
  if (path === "/protejida") {
    return (
      <PrivateRoute>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
          <div className="bg-white border border-gray-300 rounded p-6 shadow-sm max-w-sm w-full text-center">
            <h2 className="text-lg font-bold text-green-600 mb-2">Ruta Protegida</h2>
            <p className="text-sm text-gray-700 mb-4 font-medium">Ya estoy logeado en el sistema.</p>
            <button
              onClick={() => { window.location.pathname = "/"; }}
              className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-1.5 px-4 rounded text-sm cursor-pointer"
            >
              Volver al Inicio
            </button>
          </div>
        </div>
      </PrivateRoute>
    );
  }

  // Flujo normal (Login o Home)
  if (!token) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans p-6 items-center">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 items-start justify-center">
        
        {/* Columna Izquierda: Perfil y Formulario de Creación */}
        <div className="flex flex-col gap-6 w-full lg:w-80 shrink-0">
          
          {/* Tarjeta de Sesión */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm w-full">
            <h2 className="text-lg font-bold text-gray-800 text-center mb-4 border-b pb-2">
              Sesión Iniciada
            </h2>

            {/* Información de Usuario */}
            <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-4">
              <h3 className="text-xs font-bold uppercase text-gray-500 mb-3 border-b pb-1">
                Usuario Activo
              </h3>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-gray-500 font-medium">Nombre completo:</span>{" "}
                  <span className="text-gray-900 font-semibold">{user?.nombre || "Administrador"} {user?.apellido || "Sistema"}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Usuario:</span>{" "}
                  <span className="text-gray-900 font-semibold">@{user?.username || "admin"}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Email:</span>{" "}
                  <span className="text-gray-900 font-semibold">{user?.email || "admin@soporte.com"}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Rol:</span>{" "}
                  <span className="text-gray-900 font-semibold">{user?.role || "ADMIN"}</span>
                </div>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { window.location.pathname = "/protejida"; }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 rounded text-xs cursor-pointer transition duration-150"
              >
                Ir a Ruta Protegida (/protejida)
              </button>
              <button
                onClick={logout}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-1.5 rounded text-xs cursor-pointer transition duration-150"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>

          {/* Formulario de Creación (Punto 3) */}
          <CreateTicketForm />

        </div>

        {/* Columna Derecha: Listado de Tickets (Punto 2) */}
        <div className="flex-1 w-full">
          <TicketsPage />
        </div>

      </div>
    </div>
  );
}

export default App;

