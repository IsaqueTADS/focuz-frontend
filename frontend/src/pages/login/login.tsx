import { Outlet } from "react-router-dom";

import PaginaFooter from "../dashboard/pagina-footer";

export function Login() {
  return (
    <>
      <Outlet />
      <PaginaFooter />
    </>
  );
}
