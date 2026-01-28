import type { EventoImpulsionado } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventoUnicoImpulsionado(
  EventoImpulsoId: string,
  signal?: AbortSignal
) {
  const response = await api.get<EventoImpulsionado>(
    `/eventos/unico/impulsionado/${EventoImpulsoId}`,
    {
      signal,
    }
  );

  return response.data;
}
