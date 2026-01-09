import { Outlet } from "react-router-dom";

import { TabsNavegacao } from "@/components/tabs-navegacao";
import { useUsuario } from "@/contexts/usuario-context";

export function Usuarios() {
  const { data } = useUsuario();

  const abas = [
    {
      valor: "meuperfil",
      rotaAtiva: "/perfil",
      para: "/perfil",
      label: "Meu Perfil",
    },
    {
      valor: "meuseventos",
      rotaAtiva: "/perfil/eventos",
      para: `/perfil/eventos/${data?.id}`,
      label: "Meus Eventos",
      mostrar: !!data,
    },
    {
      valor: "configuracoes",
      rotaAtiva: "/perfil/config",
      para: "/perfil/config",
      label: "Configurações",
      mostrar: !!data,
    },
  ];

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Perfil</h2>
      <TabsNavegacao
        abas={abas}
        className="md:mb-6 flex mb-4"
        tabsListClassName="!flex !flex-warap  !h-auto  "
      />
      <div>
        <Outlet />
      </div>
    </div>
  );
}
