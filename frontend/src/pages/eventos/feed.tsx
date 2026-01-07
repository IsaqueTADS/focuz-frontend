import type { Evento } from "@/@types/eventos";

import { EventoCard } from "./evento-card";

export function Feed({ eventos }: { eventos: Evento[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
      {eventos.map((evento) => (
        <EventoCard key={evento.id} evento={evento} size="sm" />
      ))}
    </div>
  );
}
