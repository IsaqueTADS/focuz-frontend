import type { Evento } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventosUsuario(
  signal?: AbortSignal,
  maisAcessados?: number
) {
  const response = await api.get<Evento[]>(`/eventos/me`, {
    params: {
      maisAcessados : maisAcessados,
    },
    signal,
  });

  return response.data;
}
