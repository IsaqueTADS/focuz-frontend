import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Calendar, Clock } from "lucide-react";

import { GraficoAcessosEventos } from "@/components/graficos/grafico-acessos-eventos";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useUsuario } from "@/contexts/usuario-context";
import { useEventosUsuario } from "@/domains/eventos/hooks/use-eventos-usuario";
import { useClock } from "@/hooks/useClock";
import { formartarData } from "@/utils/formatar-data";

export function PerfilUsuario() {
  const { data } = useUsuario();
  const time = useClock();

  const getInitials = (nome?: string) => {
    if (!nome) return "U";
    return nome
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getDayPeriod = () => {
    const hour = time.getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  const formatDate = () => {
    return time.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const { evento } = useEventosUsuario({
    maisAcessados: 8,
  });

  console.log(evento);

  return (
    <div className="lg:grid-cols-3 grid w-full grid-cols-1 grid-rows-3 gap-4">
      {/* Card do Perfil - ocupa 2 colunas */}
      <Card className="row-start-1">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4">
            <Avatar className="border-border w-16 h-16 overflow-hidden border-2 rounded-full shadow-sm">
              <AvatarImage
                src={data?.foto_url}
                alt={data?.nome}
                className="object-cover w-full h-full"
              />
              <AvatarFallback className="bg-linear-to-br from-primary/20 to-primary/10 text-primary flex items-center justify-center w-full h-full text-lg font-semibold">
                {getInitials(data?.nome)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold tracking-tight">
                {data?.nome || "Usuário"}
              </h2>
              {data?.email && (
                <p className="text-muted-foreground text-sm">{data.email}</p>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="text-muted-foreground flex items-center gap-2 text-sm">
            <Calendar className="shrink-0 w-4 h-4" />
            <span>Membro desde {formartarData(data?.criado_em || "")}</span>
          </div>
        </CardContent>
      </Card>

      {/* Card do Relógio - ocupa 1 coluna */}
      <Card className="lg:col-span-2 lg:row-1 row-2">
        <CardHeader className="flex flex-col items-center justify-center h-full pb-6 space-y-3">
          <div className="text-muted-foreground flex items-center gap-2 text-xs">
            <Clock className="h-3.5 w-3.5" />
            <span className="capitalize">{formatDate()}</span>
          </div>

          <div className="tabular-nums font-mono text-4xl font-bold tracking-tight">
            {time.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </div>

          <p className="text-muted-foreground text-sm font-medium text-center">
            {getDayPeriod()}, {data?.nome?.split(" ")[0] || "visitante"}!
          </p>
        </CardHeader>
      </Card>
      <Card className="lg:row-2 row-3 col-span-3 p-5">
        <h3 className="text-2xl">Eventos mais acessados</h3>
        <GraficoAcessosEventos eventos={evento || []} />
      </Card>
    </div>
  );
}
