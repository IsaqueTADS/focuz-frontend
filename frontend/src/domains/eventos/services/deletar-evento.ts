import { api } from "@/services/api";

export async function deletarEvento(eventoId, signal?: AbortSignal) {
  const response = await api.delete(`/eventos/deletar/${eventoId}`, {
    signal,
  });

  return response.data;
}
