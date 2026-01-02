import { Outlet } from "react-router-dom";

import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import data from "../../../data.json";
import PaginaFooter from "./pagina-footer";

export default function PaginaPrincipal() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-col flex-1">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="md:gap-6 md:py-6 flex flex-col gap-4 py-4">
              <SectionCards />
              <div className="lg:px-6 px-4">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>

          <Outlet />

          <PaginaFooter />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
