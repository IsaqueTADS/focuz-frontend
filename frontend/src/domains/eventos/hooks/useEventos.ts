import React from "react";

import type { Evento } from "@/@types/eventos";

import { buscarEventos } from "../services/eventos";

interface IUseEventos {
  data: Evento[];
  loading: boolean;
  error: string | null;
}

export function useEventos({
  pagina,
  titulo,
  cidadeId,
  categoriaEventoId,
  itemsPorPagina,
}: {
  pagina: number;
  titulo?: string;
  cidadeId?: string;
  categoriaEventoId?: string;
  itemsPorPagina?: number;
}): IUseEventos {
  const [data, setData] = React.useState<Evento[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    const delay = titulo ? 500 : 0;

    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await buscarEventos(
          pagina,
          titulo,
          cidadeId,
          categoriaEventoId,
          controller.signal
        );

        setData((prev) => (pagina === 1 ? data : [...prev, ...data]));

       
      } catch (err) {

        console.log(err)
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }, delay);

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [pagina, titulo, cidadeId, categoriaEventoId]);

  return { loading, data, error };
}
