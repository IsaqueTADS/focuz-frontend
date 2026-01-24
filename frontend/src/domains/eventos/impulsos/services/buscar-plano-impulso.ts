import { api } from "@/services/api";

export async function buscarPlanoImpulso(
  
  signal?: AbortSignal
) {
  const response = await api.get(
    `/impulsos/me`,
    {
      signal,
    }
  );

  return response.data;
}
