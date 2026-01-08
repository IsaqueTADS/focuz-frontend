import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface EventoComAcessos {
  id: string;
  titulo: string;
  acessos: number;
}

interface PropsGraficoAcessosEventos {
  eventos: EventoComAcessos[];
}

export function GraficoAcessosEventos({ eventos }: PropsGraficoAcessosEventos) {
  return (
    <div className="h-75 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={eventos} layout="vertical">
          <XAxis type="number" />
          <YAxis type="category" dataKey="titulo" />
          <Tooltip />
          <Bar dataKey="acessos" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
