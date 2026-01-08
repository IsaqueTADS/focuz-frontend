// components/ui/tabs-navegacao.tsx
import { useLocation } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AbaConfig {
  valor: string;
  rotaAtiva: string | string[]; // pode ser uma string ou array de strings
  para: string;
  label: string;
  mostrar?: boolean;
}

interface TabsNavegacaoProps {
  abas: AbaConfig[];
  className?: string;
}

export function TabsNavegacao({ abas, className }: TabsNavegacaoProps) {
  const localizacao = useLocation();

  const obterAbaAtiva = () => {
    for (const aba of abas) {
      const rotas = Array.isArray(aba.rotaAtiva)
        ? aba.rotaAtiva
        : [aba.rotaAtiva];

      for (const rota of rotas) {
        if (
          localizacao.pathname === rota ||
          localizacao.pathname.includes(rota)
        ) {
          return aba.valor;
        }
      }
    }
    return abas[0]?.valor;
  };

  return (
    <Tabs value={obterAbaAtiva()} className={className}>
      <TabsList>
        {abas
          .filter((aba) => aba.mostrar !== false)
          .map((aba) => (
            <TabsTrigger key={aba.valor} value={aba.valor} asChild>
              <NavLink to={aba.para}>{aba.label}</NavLink>
            </TabsTrigger>
          ))}
      </TabsList>
    </Tabs>
  );
}
