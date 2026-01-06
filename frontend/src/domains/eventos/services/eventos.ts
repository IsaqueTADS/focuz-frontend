import type { Evento } from "@/@types/eventos";
import { api } from "@/services/api";

export async function buscarEventos(
  pagina: number,
  titulo?: string,
  cidadeId?: string,
  categoriaEventoId?: string,
  signal?: AbortSignal
) {
  const response = await api.get<Evento[]>(`/eventos/`, {
    params: {
      total: 8,
      pagina,
      pesquisaTitulo: titulo,
      cidadeId,
      categoriaEventoId,
    },
    signal,
  });

  return response.data;
}
