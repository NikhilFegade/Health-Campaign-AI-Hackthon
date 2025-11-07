import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardMetricCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

export default function DashboardMetricCard({
  title,
  value,
  icon,
  trend,
  className
}: DashboardMetricCardProps) {
  return (
    <Card className={cn("p-6", className)} data-testid={`card-metric-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-2">{title}</p>
          <p className="text-4xl font-bold text-foreground">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className="material-icons text-base" style={{ 
                color: trend.isPositive ? 'rgb(34 197 94)' : 'rgb(239 68 68)' 
              }}>
                {trend.isPositive ? 'trending_up' : 'trending_down'}
              </span>
              <span className={cn(
                "text-sm font-medium",
                trend.isPositive ? "text-green-600" : "text-red-600"
              )}>
                {trend.value}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
          <span className="material-icons text-2xl text-primary">{icon}</span>
        </div>
      </div>
    </Card>
  );
}
