import { Outlet, useLocation } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUsuario } from "@/contexts/usuario-context";

export function Usuarios() {
  const { data } = useUsuario();
  const localizacao = useLocation();

  // Determina qual aba está ativa baseado na rota atual
  const obterAbaAtiva = () => {
    if (localizacao.pathname.includes("/perfil/eventos")) {
      return "meuseventos";
    }
    if (localizacao.pathname.includes("/perfil/config")) {
      return "configuracoes";
    }
    if (localizacao.pathname === "/perfil") {
      return "meuperfil";
    }
    return "meuperfil";
  };

  return (
    <>
      <div>
        <h2 className="mb-4 text-xl font-semibold">Perfil</h2>
        <Tabs value={obterAbaAtiva()} className="md:mb-6 mb-4">
          <TabsList>
            <TabsTrigger value="meuperfil" asChild>
              <NavLink to="/perfil">Meu Perfil</NavLink>
            </TabsTrigger>

            {data && (
              <TabsTrigger value="meuseventos" asChild>
                <NavLink to={`/perfil/eventos/${data.id}`}>
                  Meus Eventos
                </NavLink>
              </TabsTrigger>
            )}

            {data && (
              <TabsTrigger value="configuracoes" asChild>
                <NavLink to="/perfil/config">Configurações</NavLink>
              </TabsTrigger>
            )}
          </TabsList>
        </Tabs>

        <div>
          <Outlet />
        </div>
      </div>
    </>
  );
}
