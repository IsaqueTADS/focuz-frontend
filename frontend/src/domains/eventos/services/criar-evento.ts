import { api } from "@/services/api";

export async function criarEvento(formData: FormData, signal?: AbortSignal) {
  const response = await api.post(`/eventos/criar`, formData, {
    signal,
  });

  return response.data;
}
