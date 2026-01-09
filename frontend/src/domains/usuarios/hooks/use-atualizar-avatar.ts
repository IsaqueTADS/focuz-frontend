import React from "react";

import { atualizarAvatarUsuario } from "../services/atualizar-avatar-usuario";

interface IUseAvatar {
  loading: boolean;
  error: string | null;
}

export function useAtualziarAvatar(formData: FormData): IUseAvatar {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function atualizarAvatarUsuarioFetch() {
      try {
        setLoading(true);

        await atualizarAvatarUsuario(formData, controller.signal);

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

    atualizarAvatarUsuarioFetch();

    return () => {
      controller.abort();
    };
  }, [formData]);

  return { loading, error };
}
