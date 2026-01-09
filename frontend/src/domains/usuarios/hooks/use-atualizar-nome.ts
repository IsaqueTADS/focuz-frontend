import React from "react";

import { atualizarNomeUsuario } from "../services/atualizar-nome-usuario";

interface RetornoUseAtualizarNome {
  carregando: boolean;
  erro: string | null;
  atualizarNome: (nomeUsuario: string) => Promise<void>;
}

export function useAtualizarNome(): RetornoUseAtualizarNome {
  const [carregando, setCarregando] = React.useState(false);
  const [erro, setErro] = React.useState<string | null>(null);

  const atualizarNome = React.useCallback(async (nomeUsuario: string) => {
    try {
      setCarregando(true);
      await atualizarNomeUsuario(nomeUsuario);
      setErro(null);
    } catch (err) {
      if (err instanceof Error && err.name !== "CanceledError") {
        setErro(err.message);
      }
    } finally {
      setCarregando(false);
    }
  }, []);

  return {
    carregando,
    erro,
    atualizarNome,
  };
}
