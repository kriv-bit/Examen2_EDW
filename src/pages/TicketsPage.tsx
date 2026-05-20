import React, { useState, useMemo } from "react";
import { useTickets } from "../api/tickets.queries";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import type { TicketStatus, Priority } from "../api/tickets";

export const TicketsPage: React.FC = () => {
  const { data: tickets, isLoading, error } = useTickets();

  // Estados de filtros
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "">("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");

  // Debounce del buscador de texto
  const debouncedSearch = useDebouncedValue(search, 300);

  // Extraer dinámicamente las categorías únicas de la lista de tickets
  const uniqueCategories = useMemo(() => {
    if (!tickets) return [];
    const unique = new Set(
      tickets
        .map((t) => t.categoriaNombre)
        .filter((name): name is string => !!name)
    );
    return Array.from(unique).sort();
  }, [tickets]);

  // Filtrado en memoria usando useMemo
  const filteredTickets = useMemo(() => {
    if (!tickets) return [];
    return tickets.filter((ticket) => {
      const matchText =
        ticket.titulo.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        ticket.descripcion.toLowerCase().includes(debouncedSearch.toLowerCase());
      
      const matchStatus = !statusFilter || ticket.status === statusFilter;
      const matchPriority = !priorityFilter || ticket.prioridad === priorityFilter;
      const matchCategory = !categoryFilter || ticket.categoriaNombre === categoryFilter;

      return matchText && matchStatus && matchPriority && matchCategory;
    });
  }, [tickets, debouncedSearch, statusFilter, priorityFilter, categoryFilter]);

  // Formatear fecha simple
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  // Retornar estilos condicionales simples para badges de estados
  const getStatusBadge = (status: TicketStatus) => {
    switch (status) {
      case "ABIERTO":
        return <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded border border-blue-200">Abierto</span>;
      case "EN_PROCESO":
        return <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded border border-amber-200">En Proceso</span>;
      case "RESUELTO":
        return <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded border border-green-200">Resuelto</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2 py-0.5 rounded border border-gray-200">{status}</span>;
    }
  };

  // Retornar estilos condicionales simples para badges de prioridad
  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case "URGENTE":
        return <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-0.5 rounded border border-red-200">Urgente</span>;
      case "ALTA":
        return <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-2 py-0.5 rounded border border-orange-200">Alta</span>;
      case "MEDIA":
        return <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-0.5 rounded border border-yellow-200">Media</span>;
      case "BAJA":
        return <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded border border-green-200">Baja</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2 py-0.5 rounded border border-gray-200">{priority}</span>;
    }
  };

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm w-full max-w-4xl">
      
      {/* Encabezado */}
      <div className="mb-6 border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">Listado de Tickets</h2>
        <p className="text-xs text-gray-500">Consulta y administra las solicitudes del sistema</p>
      </div>

      {/* Panel de Filtros Básicos */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6 bg-gray-50 p-4 border border-gray-200 rounded">
        {/* Buscador de Texto */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Buscar por texto</label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Título o descripción..."
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Selector de Categoría */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Categoría</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
          >
            <option value="">Todas las categorías</option>
            {uniqueCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Selector de Estado */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Estado</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TicketStatus | "")}
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
          >
            <option value="">Todos los estados</option>
            <option value="ABIERTO">Abierto</option>
            <option value="EN_PROCESO">En Proceso</option>
            <option value="RESUELTO">Resuelto</option>
          </select>
        </div>

        {/* Selector de Prioridad */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Prioridad</label>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as Priority | "")}
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
          >
            <option value="">Todas las prioridades</option>
            <option value="BAJA">Baja</option>
            <option value="MEDIA">Media</option>
            <option value="ALTA">Alta</option>
            <option value="URGENTE">Urgente</option>
          </select>
        </div>
      </div>

      {/* Manejo de Carga y Error */}
      {isLoading && (
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm font-medium">Cargando tickets del servidor...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded text-sm mb-6 text-center">
          <p className="font-semibold">Error al obtener tickets:</p>
          <p className="text-xs">{(error as any)?.message || "Error desconocido de red."}</p>
        </div>
      )}

      {/* Lista de Tickets en Formato Tabla Simple */}
      {!isLoading && !error && (
        <div className="overflow-x-auto border border-gray-200 rounded">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200 font-semibold text-gray-700 text-xs uppercase">
                <th className="py-2.5 px-3">Título</th>
                <th className="py-2.5 px-3">Descripción</th>
                <th className="py-2.5 px-3 text-center">Estado</th>
                <th className="py-2.5 px-3 text-center">Prioridad</th>
                <th className="py-2.5 px-3">Categoría</th>
                <th className="py-2.5 px-3">Asignado</th>
                <th className="py-2.5 px-3">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500 text-sm font-medium">
                    No se encontraron tickets registrados.
                  </td>
                </tr>
              ) : (
                filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-gray-200 hover:bg-gray-50 transition duration-150">
                    {/* Título */}
                    <td className="py-3 px-3 font-semibold text-gray-800">
                      {ticket.titulo}
                    </td>

                    {/* Descripción */}
                    <td className="py-3 px-3 text-xs text-gray-600 max-w-xs truncate" title={ticket.descripcion}>
                      {ticket.descripcion}
                    </td>

                    {/* Estado */}
                    <td className="py-3 px-3 text-center">
                      {getStatusBadge(ticket.status)}
                    </td>

                    {/* Prioridad */}
                    <td className="py-3 px-3 text-center">
                      {getPriorityBadge(ticket.prioridad)}
                    </td>

                    {/* Categoría */}
                    <td className="py-3 px-3 text-gray-700">
                      {ticket.categoriaNombre || "Otros"}
                    </td>

                    {/* Asignado A */}
                    <td className="py-3 px-3 text-xs text-gray-700">
                      {ticket.asignadoANombreCompleto ? (
                        <div>
                          <p className="font-semibold text-gray-800">{ticket.asignadoANombreCompleto}</p>
                          <p className="text-gray-400">@{ticket.asignadoAUsername}</p>
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">Sin asignar</span>
                      )}
                    </td>

                    {/* Fecha de creación */}
                    <td className="py-3 px-3 text-xs text-gray-500">
                      {formatDate(ticket.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TicketsPage;
