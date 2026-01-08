import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Calendar, Clock } from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useUsuario } from "@/contexts/usuario-context";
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
      {/* Card do Perfil - ocupa 2 colunas */}
      <Card className="">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 rounded-full overflow-hidden border-2 border-border shadow-sm">
              <AvatarImage
                src={data?.foto_url}
                alt={data?.nome}
                className="h-full w-full object-cover"
              />
              <AvatarFallback className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-primary/10 text-lg font-semibold text-primary">
                {getInitials(data?.nome)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold tracking-tight">
                {data?.nome || "Usuário"}
              </h2>
              {data?.email && (
                <p className="text-sm text-muted-foreground">
                  {data.email}
                </p>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span>Membro desde {formartarData(data?.criado_em || "")}</span>
          </div>
        </CardContent>
      </Card>

      {/* Card do Relógio - ocupa 1 coluna */}
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-col items-center justify-center space-y-3 h-full pb-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span className="capitalize">{formatDate()}</span>
          </div>
          
          <div className="font-mono text-4xl font-bold tracking-tight tabular-nums">
            {time.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </div>
          
          <p className="text-sm font-medium text-muted-foreground text-center">
            {getDayPeriod()}, {data?.nome?.split(" ")[0] || "visitante"}!
          </p>
        </CardHeader>
      </Card>
    </div>
  );
}