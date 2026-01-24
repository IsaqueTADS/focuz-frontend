import axios from "axios";
import React from "react";

import { buscarPlanoImpulso } from "../services/buscar-plano-impulso";


interface RetornoUseBuscarPlanosImpulso {
  loading: boolean;
  error: string | null;
  buscarPlanoImpulsoFetch: () => Promise<BuscarPlanosImpulsoResultado | null | void>
}

interface BuscarPlanosImpulsoResultado {
  error?: string | null
}

export function useBuscarPlanosImpulso(): RetornoUseBuscarPlanosImpulso {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null >(null);

  const buscarPlanoImpulsoFetch = React.useCallback(
    async (  ) : Promise<BuscarPlanosImpulsoResultado | null | void> => {
      try {
        setLoading(true);
        await  buscarPlanoImpulso()
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.code === "ERR_CANCELED") {
            return ;
          }
          setError(err.response?.data?.error ?? "Erro ao processar requisição");
          return {error: err.response?.data?.error ?? "Erro ao processar requisição"}
        } else {
          setError("Erro inesperado");
          return {error: "Erro inesperado" }
        }
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    loading,
    error,
    buscarPlanoImpulsoFetch
  };
}
