import React from "react";

import type { EventoImpulsionado } from "@/@types/eventos";

import { buscarEventoUnicoImpulsionado } from "../services/evento-unico-impulsionado";

interface IUseEventosImpulsionado {
  evento: EventoImpulsionado | null;
  loading: boolean;
  error: string | null;
}

export function useEventoUnicoImpulsionado({
  eventoId,
}: {
  eventoId: string;
}): IUseEventosImpulsionado {
  const [evento, setEvento] = React.useState<EventoImpulsionado | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function buscarEventoUnicoImpulsionadoFetch() {
      try {
        setLoading(true);

        const data = await buscarEventoUnicoImpulsionado(eventoId);

        setEvento(data);
        setError(null);
      } catch (err) {
        console.log(err);
        if (err instanceof Error && err.name !== "CanceledError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    buscarEventoUnicoImpulsionadoFetch();

    return () => {
      controller.abort();
    };
  }, [eventoId]);

  return { loading, evento, error };
}
