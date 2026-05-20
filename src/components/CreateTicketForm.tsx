import React, { useState } from "react";
import { useCreateTicket } from "../api/tickets.queries";
import { useCategories } from "../api/categories.queries";
import type { Priority } from "../api/tickets";

export const CreateTicketForm: React.FC = () => {
  const { mutate: createTicket, isPending, error, isSuccess } = useCreateTicket();
  const { data: categories, isLoading: loadingCategories } = useCategories();

  // Estados locales para los campos del formulario
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [prioridad, setPrioridad] = useState<Priority>("BAJA");
  const [categoriaId, setCategoriaId] = useState<string>("");
  
  // Validaciones locales
  const [localError, setLocalError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");

    if (!titulo.trim()) {
      setLocalError("El título es obligatorio.");
      return;
    }
    if (titulo.length > 150) {
      setLocalError("El título no puede superar los 150 caracteres.");
      return;
    }
    if (!descripcion.trim()) {
      setLocalError("La descripción es obligatoria.");
      return;
    }
    if (!categoriaId) {
      setLocalError("Debes seleccionar una categoría.");
      return;
    }

    createTicket(
      {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        prioridad,
        categoriaId: Number(categoriaId),
      },
      {
        onSuccess: () => {
          // Limpiar el formulario al crearse con éxito
          setTitulo("");
          setDescripcion("");
          setPrioridad("BAJA");
          setCategoriaId("");
          setLocalError("");
        },
      }
    );
  };

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm w-full max-w-md">
      <div className="mb-4 border-b pb-3">
        <h2 className="text-lg font-bold text-gray-800">Crear Nuevo Ticket</h2>
        <p className="text-xs text-gray-500">Registra un nuevo incidente o solicitud</p>
      </div>

      {/* Alertas de Mensaje */}
      {localError && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-2.5 rounded mb-4 font-medium">
          {localError}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-2.5 rounded mb-4 font-medium">
          Error: {(error as any).message || "No se pudo crear el ticket."}
        </div>
      )}

      {isSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-xs p-2.5 rounded mb-4 font-medium">
          ¡Ticket creado exitosamente!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo Título */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Título</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Error al iniciar sesión en el portal"
            maxLength={150}
            className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
            disabled={isPending}
          />
        </div>

        {/* Campo Descripción */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Descripción</label>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Detalla lo que está sucediendo o lo que necesitas..."
            rows={3}
            className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500 resize-none"
            disabled={isPending}
          />
        </div>

        {/* Fila de Categoría y Prioridad */}
        <div className="grid grid-cols-2 gap-3">
          {/* Campo Categoría */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Categoría</label>
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
              disabled={isPending || loadingCategories}
            >
              <option value="">Seleccionar...</option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Campo Prioridad */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Prioridad</label>
            <select
              value={prioridad}
              onChange={(e) => setPrioridad(e.target.value as Priority)}
              className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-500"
              disabled={isPending}
            >
              <option value="BAJA">Baja</option>
              <option value="MEDIA">Media</option>
              <option value="ALTA">Alta</option>
              <option value="CRITICA">Critica</option>
            </select>
          </div>
        </div>

        {/* Botón de Enviar */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded text-sm cursor-pointer transition duration-150 flex items-center justify-center disabled:opacity-50"
          disabled={isPending}
        >
          {isPending ? "Creando..." : "Crear Ticket"}
        </button>
      </form>
    </div>
  );
};

export default CreateTicketForm;
