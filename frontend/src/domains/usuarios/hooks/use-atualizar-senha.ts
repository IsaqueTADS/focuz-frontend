import React from "react";

import { atualizarSenhaUsuario } from "../services/atualizar-senha-usuario";

interface RetornoUseAtualizarNome {
  loading: boolean;
  erro: string | null;
  atualizarSenha: (senhaAntiga: string, novaSenha: string) => Promise<void>;
}

export function useAtualizarSenha(): RetornoUseAtualizarNome {
  const [loading, setLoading] = React.useState(false);
  const [error, setErro] = React.useState<string | null>(null);

  const atualizarSenha = React.useCallback(
    async (senhaAntiga: string, novaSenha: string) => {
      try {
        setLoading(true);
        await atualizarSenhaUsuario(senhaAntiga, novaSenha);
        setErro(null);
      } catch (err) {
        if (err instanceof Error && err.name !== "CanceledError") {
          setErro(err.message);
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
    atualizarSenha,
  };
}
