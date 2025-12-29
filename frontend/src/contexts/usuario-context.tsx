import React, { Children } from "react";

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
}

const usuarioContexto = React.createContext<IUsuarioContexto | null>(null);

export function useUsuario() {
  if (!usuarioContexto) return null;
  return usuarioContexto;
}

async function usuarioLogin({
  email,
  senha,
}: {
  email: string;
  senha: string;
}) {
  try {
    const response = await api.post("/auth/login", { email, senha });

    console.log(response.status);
  } catch (err) {
    console.log(err);
  }
}

export function UsuariosProvider({ children }: React.PropsWithChildren) {
  const [data, setData] = React.useState<Usuario | null>(null);
  React.useEffect(() => {
    console.log("oi");
  }, []);

  return (
    <usuarioContexto.Provider value={{ usuarioLogin, data }}>
      {children}
    </usuarioContexto.Provider>
  );
}
