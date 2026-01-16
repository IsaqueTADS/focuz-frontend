import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import Head from "@/helpers/head";

import data from "../../../data.json";

export function PaginaPrincipal() {
  return (
    <>
      <Head title="Home" />
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="md:gap-6 md:py-6 flex flex-col gap-4 py-4">
          <SectionCards />
          <div className="lg:px-6 px-4">
            <ChartAreaInteractive />
          </div>
          <DataTable data={data} />
        </div>
      </div>
    </>
  );
}
