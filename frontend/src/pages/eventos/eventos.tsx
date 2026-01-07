import { Outlet } from "react-router-dom";

import { AvancarButton } from "@/components/AvancarButton";
import { VoltarButton } from "@/components/VoltarButton";

export function Eventos() {
  return (
    <div>
      <div className="flex gap-2 mb-7">
        <VoltarButton />
        <AvancarButton />
      </div>
      <Outlet />
    </div>
  );
}
