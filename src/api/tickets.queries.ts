import { useQuery } from "@tanstack/react-query";
import { ticketsApi } from "./tickets";

const keys = {
  all: ["tickets"] as const,
};

export function useTickets() {
  return useQuery({
    queryKey: keys.all,
    queryFn: async () => {
      const res = await ticketsApi.list();
      return res.data; // Retorna la lista interna de tickets (TicketResponse[])
    },
  });
}
