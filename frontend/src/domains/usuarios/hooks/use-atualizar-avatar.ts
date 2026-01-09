import React from "react";

import { atualizarAvatarUsuario } from "../services/atualizar-avatar-usuario";

interface RetornoUseAtualizarAvatar {
  loading: boolean;
  erro: string | null;
  atualizarAvatar: (arquivo: File) => Promise<void>;
}

export function useAtualizarAvatar(): RetornoUseAtualizarAvatar {
  const [loading, setLoading] = React.useState(false);
  const [erro, setErro] = React.useState<string | null>(null);

  const atualizarAvatar = React.useCallback(async (arquivo: File) => {
    const controller = new AbortController();
    const formData = new FormData();

    formData.append("avatar", arquivo);

    try {
      setLoading(true);
      await atualizarAvatarUsuario(formData, controller.signal);
      setErro(null);
    } catch (err) {
      if (err instanceof Error && err.name !== "CanceledError") {
        setErro(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    erro,
    atualizarAvatar,
  };
}
