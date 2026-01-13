import { Navigate, Outlet } from "react-router-dom";

import { useUsuario } from "@/contexts/usuario-context";

import PaginaFooter from "../dashboard/pagina-footer";

export function Login() {
  const { login } = useUsuario();

  if (login) {
    return <Navigate to={"/perfil"} />;
  }
  return (
    <>
      <Outlet />
      <PaginaFooter />
    </>
  );
}
