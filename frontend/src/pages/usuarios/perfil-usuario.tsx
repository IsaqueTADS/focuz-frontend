import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

import { Card, CardHeader } from "@/components/ui/card";
import { useUsuario } from "@/contexts/usuario-context";
import { formartarData } from "@/utils/formatar-data";

export function PerfilUsuario() {
  const { data } = useUsuario();
  return (
    <div className="grid grid-cols-2">
      <Card className="h-175 w-120">
        <CardHeader className="justify-center text-center">
          <Avatar className="flex items-center justify-center">
            <AvatarImage
              className="h-35 rounded-full"
              src={data?.foto_url}
              alt={`foto de perfil ${data?.nome}`}
            />
            <AvatarFallback />
          </Avatar>
          <div className="flex flex-col">
            <h3 className="text-xl font-semibold m-0 p-0">{data?.nome}</h3>
            <p className="font-mono m-0 p-0">
              criado_em: {formartarData(data?.criado_em || "")}
            </p>
          </div>
        </CardHeader>
      </Card>

    </div>
  );
}
