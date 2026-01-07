import { Outlet } from "react-router-dom";

export function Eventos() {
  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Feed Eventos</h2>
      <Outlet />
    </div>
  );
}
