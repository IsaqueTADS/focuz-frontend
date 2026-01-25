import { Bar, BarChart, XAxis, YAxis } from "recharts";

import type { Evento } from "@/@types/eventos";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface PropsGraficoAcessosEventos {
  eventos: Evento[];
}

const chartConfig = {
  acessos: {
    label: "Acessos",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function GraficoAcessosEventos({ eventos }: PropsGraficoAcessosEventos) {
  return (
    <div className="h-85 md:min-h-90 md:mb-5 w-full">
      <ChartContainer config={chartConfig} className=" w-full h-full">
        <BarChart data={eventos} layout="vertical">
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tickMargin={7}
          />
          <YAxis
            type="category"
            dataKey="titulo"
            tickLine={false}
            axisLine={false}
            tickMargin={7}
            width={100}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                labelFormatter={(_, payload) => payload?.[0]?.payload?.titulo}
              />
            }
          />

          <Bar
            dataKey="acessos"
            fill="var(--color-acessos)"
            radius={5}
            barSize={70}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
