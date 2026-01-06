import { Outlet } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Usuarios() {
  return (
    <>
      <div>
        <h2 className="mb-4 text-xl font-semibold">Perfil</h2>
        <Tabs defaultValue="meuperfil" className="md:mb-6 mb-4">
          <TabsList>
            <TabsTrigger value="meuperfil" asChild>
              <NavLink to={"/perfil"}>Meu Perfil</NavLink>
            </TabsTrigger>
            <TabsTrigger value="meuseventos">
              <NavLink to={"/perfil/eventos"}>Meus Eventos</NavLink>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="">
          <Outlet />
        </div>
      </div>
    </>
  );
}
