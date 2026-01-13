import { api } from "@/services/api";

export async function buscarEstados(signal: AbortSignal) {
  const response = await api.get("estados/todos", { signal });

  return response.data;
}
