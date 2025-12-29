import { AxiosError } from "axios";
import React from "react";

import type { Usuario } from "@/@types/usuario";
import { api } from "@/services/api";

interface IUsuarioContexto {
  data: Usuario | null;
  usuarioLogin({
    email,
    senha,
  }: {
    email: string;
    senha: string;
  }): Promise<void>;
  error: string;
}

const usuarioContexto = React.createContext<IUsuarioContexto | null>(null);

export function useUsuario() {
  const contexto = React.useContext(usuarioContexto);

  if (!contexto)
    throw new Error("useUsuario precisa estar dentro do usuarioProvider");
  return contexto;
}

export function UsuariosProvider({ children }: React.PropsWithChildren) {
  const [data, setData] = React.useState<Usuario | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  async function usuarioLogin({
    email,
    senha,
  }: {
    email: string;
    senha: string;
  }) {
    try {
      const response = await api.post<{ token: string }>("/auth/login", {
        email,
        senha,
      });

      console.log(response.data);

      localStorage.setItem("token", response.data.token);
    } catch (err) {
      if (err instanceof AxiosError) {
        setError(err.response?.data.error);
      }
    }
  }

  async function buscarUsuarios() {
    const response = await api.get<Usuario>("/usuarios/me");

    setData(response.data);
  }

  React.useEffect(() => {
    console.log("oi");

    buscarUsuarios();
  }, []);

  return (
    <usuarioContexto.Provider value={{ usuarioLogin, data, error }}>
      {children}
    </usuarioContexto.Provider>
  );
}
