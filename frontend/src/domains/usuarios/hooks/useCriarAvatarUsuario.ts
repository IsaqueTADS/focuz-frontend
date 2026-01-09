import React from "react";

import { criarAvatarUsuario } from "../services/criar-avatar-usuario";

interface IUseAvatar {
  loading: boolean;
  error: string | null;
}

export function useEventoUnico(formData: FormData): IUseAvatar {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function criarAvatarUsuarioFetch() {
      try {
        setLoading(true);

        await criarAvatarUsuario(formData, controller.signal);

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

    criarAvatarUsuarioFetch();

    return () => {
      controller.abort();
    };
  }, [formData]);

  return { loading, error };
}
