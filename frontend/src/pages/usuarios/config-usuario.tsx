import clsx from "clsx";
import { Shield, User } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { Card } from "@/components/ui/card";

export function ConfigUsuario() {
  return (
    <div className="max-w-7xl grid items-start grid-cols-4 gap-5 m-auto">
      <Card className="gap-1 p-2">
        <NavLink
          to={"/perfil/config"}
          end
          className={({ isActive }) =>
            clsx(
              "flex gap-1.5 p-2  rounded-md text-md items-center justify-start",
              isActive && "bg-accent text-white"
            )
          }
        >
          <User className="h-5.5" /> Perfil
        </NavLink>
        <NavLink
          to={"/perfil/config/conta"}
          className={({ isActive }) =>
            clsx(
              "flex gap-1.5 p-2  rounded-md text-md items-center justify-start",
              isActive && "bg-accent text-white"
            )
          }
        >
          <Shield className="h-5.5" /> Conta
        </NavLink>
      </Card>

      <Card className="min-h-100 col-span-3">
        <Outlet />
      </Card>
    </div>
  );
}
