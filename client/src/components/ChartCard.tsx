import { Card } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface ChartCardProps {
  title: string;
  type: "bar" | "pie";
  data: any[];
  dataKey?: string;
  nameKey?: string;
  colors?: string[];
}

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function ChartCard({ title, type, data, dataKey = "value", nameKey = "name", colors = COLORS }: ChartCardProps) {
  return (
    <Card className="p-6" data-testid={`card-chart-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        {type === "bar" ? (
          <BarChart data={data}>
            <XAxis dataKey={nameKey} tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey={dataKey} fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        ) : (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value, percent }) => `${value} (${(percent * 100).toFixed(0)}%)`}
              outerRadius={100}
              fill="#8884d8"
              dataKey={dataKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => [`${value}`, 'Count']} />
            <Legend formatter={(value, entry: any) => `${value}: ${entry.payload.value}`} />
          </PieChart>
        )}
      </ResponsiveContainer>
    </Card>
  );
}
