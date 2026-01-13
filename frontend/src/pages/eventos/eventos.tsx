import { Outlet } from "react-router-dom";

import { AvancarButton } from "@/components/avancar-button";
import { VoltarButton } from "@/components/voltar-button";

export function Eventos() {
  return (
    <div>
      <div className="mb-7 flex gap-2">
        <VoltarButton />
        <AvancarButton />
      </div>
      <Outlet />
    </div>
  );
}
