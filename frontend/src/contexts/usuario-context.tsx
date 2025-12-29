import { AxiosError } from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

import type { Usuario } from "@/@types/usuario";
import { api } from "@/services/api";

interface IUsuarioContexto {
  data: Usuario | null;
  error: string | null;
  loading: boolean 
  login: boolean | null;
  usuarioLogin({
    email,
    senha,
  }: {
    email: string;
    senha: string;
  }): Promise<void>;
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
  const [loading, setLoading] = React.useState<boolean >(false);
  const [login, setLogin] = React.useState<boolean | null>(null);


  async function buscarUsuarios() {
    const response = await api.get<Usuario>("/usuarios/me");
    console.log(data);
    setData(response.data);
  }

  async function usuarioLogin({
    email,
    senha,
  }: {
    email: string;
    senha: string;
  }) {
    try {
      setLoading(true);
      const response = await api.post<{ token: string }>("/auth/login", {
        email,
        senha,
      });
      window.localStorage.setItem("token", response.data.token);
      buscarUsuarios();
      setLogin(true);
    } catch (err) {
      setLogin(false);
      if (err instanceof AxiosError) {
        setError(err.response?.data.error);
      }
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    console.log("oi");
  }, []);

  return (
    <usuarioContexto.Provider
      value={{ usuarioLogin, data, error, loading, login }}
    >
      {children}
    </usuarioContexto.Provider>
  );
}
