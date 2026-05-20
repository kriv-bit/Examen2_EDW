import { http, type ApiResponse } from "./http";

export type TicketStatus = "ABIERTO" | "EN_PROCESO" | "RESUELTO";
export type Priority = "BAJA" | "MEDIA" | "ALTA" | "URGENTE";

export interface TicketResponse {
  id: number;
  titulo: string;
  descripcion: string;
  status: TicketStatus;
  prioridad: Priority;
  categoriaId: number;
  categoriaNombre: string;
  creadoPorId: number;
  creadoPorUsername: string;
  asignadoAId: number | null;
  asignadoAUsername: string | null;
  asignadoANombreCompleto: string | null;
  createdAt: string;
  updatedAt: string | null;
  closedAt: string | null;
}

export interface TicketRequest {
  titulo: string;
  descripcion: string;
  prioridad: Priority;
  categoriaId: number;
}

export const ticketsApi = {
  list: () => http<ApiResponse<TicketResponse[]>>("/api/tickets"),
  create: (request: TicketRequest) =>
    http<ApiResponse<TicketResponse>>("/api/tickets", {
      method: "POST",
      body: JSON.stringify(request),
    }),
};
