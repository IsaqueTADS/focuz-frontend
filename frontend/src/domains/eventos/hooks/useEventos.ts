import React from "react";

import type { Evento } from "@/@types/eventos";

import { buscarEventos } from "../services/eventos";

interface IUseEventos {
  data: Evento[] 
  loading: boolean;
  error: string | null;
}

export function useEventos(
  pagina: number,
  titulo?: string,
  cidadeId?: string,
  categoriaEventoId?: string
): IUseEventos {
  const [data, setData] = React.useState<Evento[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchEventos() {
      try {
        setLoading(true);
        const data = await buscarEventos(
          pagina,
          titulo,
          cidadeId,
          categoriaEventoId,
          controller.signal
        );
        setData(data);
      } catch (err) {
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchEventos();

    return () => controller.abort();
  }, [pagina, cidadeId, categoriaEventoId, titulo]);

  return { loading, data, error };
}
