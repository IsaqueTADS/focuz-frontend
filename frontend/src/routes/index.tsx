import { Route, Routes } from "react-router-dom";

import PaginaNotFound from "@/components/pagina-notfound";
import PaginaDashboard from "@/pages/dashboard/pagina-dashboard";
import { PaginaPrincipal } from "@/pages/home/pagina-principal";
import { Login } from "@/pages/login/login";
import PaginaLogin from "@/pages/login/pagina-login";
import PaginaSignup from "@/pages/login/pagina-signup";
import { Usuarios } from "@/pages/usuarios/usuarios";

import { ProtectRoute } from "./guards/protect-routes";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<Login />}>
        <Route path="signup" element={<PaginaSignup />} />
        <Route path="login" element={<PaginaLogin />} />
      </Route>
      <Route path="/" element={<PaginaDashboard />}>
        <Route path="" element={<PaginaPrincipal />} />
        <Route path="/*" element={<PaginaNotFound />} />
      </Route>
      <Route path="/perfil" element={<ProtectRoute> <Usuarios /> </ProtectRoute>}>
        <Route path="" />
      </Route>
    </Routes>
  );
}
