import axios from "axios";
import React from "react";

import { redefinirSenha } from "../services/redefinir-senha";



interface RetornoUseRedefinirSenha {
  loading: boolean;
  error: string | null;
  redefinirSenhaFetch: (email: string, codigo: string, novaSenha: string) => Promise<RedefinirSenhaResultado | null>
}

interface RedefinirSenhaResultado {
  error?: string | null
}

export function useRedefinirSenha(): RetornoUseRedefinirSenha {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const redefinirSenhaFetch = React.useCallback(
    async (  email: string, codigo: string, novaSenha: string,) : Promise<RedefinirSenhaResultado | null> => {
      try {
        setLoading(true);
       const response = await redefinirSenha(email, codigo, novaSenha)
       const error = response.data
        setError(null);
        return {
          error
        }
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.code === "ERR_CANCELED") {
            return null;
          }
          setError(err.response?.data?.error ?? "Erro ao processar requisição");
        } else {
          setError("Erro inesperado");
        }
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    loading,
    error,
    redefinirSenhaFetch
  };
}
