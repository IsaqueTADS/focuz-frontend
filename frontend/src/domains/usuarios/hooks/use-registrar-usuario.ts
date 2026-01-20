import axios from "axios";
import React from "react";

import { registrarUsuario } from "../services/registrar-usuario";

interface RetornoUseRegistrarUsuario {
  carregando: boolean;
  error: string | null;
  registrarUsuarioFetch: (
    nome: string,
    email: string,
    senha: string
  ) => Promise<void>;
}

export function useRegistrarUsuario(): RetornoUseRegistrarUsuario {
  const [carregando, setCarregando] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const registrarUsuarioFetch = React.useCallback(
    async (nome: string, email: string, senha: string) => {
      try {
        setCarregando(true);
        await registrarUsuario(nome, email, senha);
        setError(null);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.code === "ERR_CANCELED") {
            return;
          }

          setError(err.response?.data?.error ?? "Erro ao processar requisição");
        } else {
          setError("Erro inesperado");
        }
      } finally {
        setCarregando(false);
      }
    },
    []
  );

  return {
    carregando,
    error,
    registrarUsuarioFetch,
  };
}
