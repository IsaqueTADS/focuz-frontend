import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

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
    <div className="h-75 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={eventos} layout="vertical">
            <XAxis
              type="number"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis type="category" dataKey="titulo" />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.titulo}
                />
              }
            />

            <Bar dataKey="acessos" fill="var(--color-acessos)" radius={5} />
          </BarChart>
        </ChartContainer>
      </ResponsiveContainer>
    </div>
  );
}
