import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketsApi, type TicketRequest } from "./tickets";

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

export function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: TicketRequest) => ticketsApi.create(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all });
    },
  });
}
