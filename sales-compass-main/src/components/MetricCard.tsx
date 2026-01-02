import { ReactNode } from "react";
import { AnimatedCounter } from "./AnimatedCounter";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend?: number;
  icon: ReactNode;
  delay?: string;
}

export const MetricCard = ({
  title,
  value,
  prefix = "",
  suffix = "",
  trend,
  icon,
  delay = "",
}: MetricCardProps) => {
  const isPositive = trend && trend > 0;
  const isNegative = trend && trend < 0;

  return (
    <div className={`glass-card p-6 ${delay}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? "trend-up" : isNegative ? "trend-down" : "text-muted-foreground"
          }`}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : isNegative ? (
              <TrendingDown className="w-4 h-4" />
            ) : null}
            <span>{Math.abs(trend).toFixed(1)}%</span>
          </div>
        )}
      </div>
      <div className="stat-value mb-2 text-foreground">
        <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
      </div>
      <div className="stat-label">{title}</div>
    </div>
  );
};
