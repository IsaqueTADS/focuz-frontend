import { Outlet } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUsuario } from "@/contexts/usuario-context";

export function Usuarios() {
  const { data } = useUsuario();
  return (
    <>
      <div>
        <h2 className="mb-4 text-xl font-semibold">Perfil</h2>
        <Tabs defaultValue="meuperfil" className="md:mb-6 mb-4">
          <TabsList>
            <TabsTrigger value="meuperfil" asChild>
              <NavLink to={"/perfil"}>Meu Perfil</NavLink>
            </TabsTrigger>

            {data && (
              <TabsTrigger value="meuseventos">
                <NavLink to={`/perfil/eventos/${data.id}`}>
                  Meus Eventos
                </NavLink>
              </TabsTrigger>
            )}
          </TabsList>
        </Tabs>

        <div className="">
          <Outlet />
        </div>
      </div>
    </>
  );
}
