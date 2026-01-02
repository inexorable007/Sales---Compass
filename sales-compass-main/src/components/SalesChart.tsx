import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { historicalData, predictedData } from "@/data/salesData";

const combinedData = [
  ...historicalData.slice(0, -1),
  ...predictedData,
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const isPredicted = payload[0]?.payload?.predicted !== undefined && 
                        payload[0]?.payload?.actual === undefined;
    
    return (
      <div className="glass-card-elevated p-4 min-w-[180px]">
        <p className="text-sm font-semibold text-foreground mb-2">{label} 2024</p>
        {payload[0]?.payload?.actual && (
          <div className="flex justify-between items-center mb-1">
            <span className="text-muted-foreground text-sm">Actual</span>
            <span className="font-mono font-semibold text-foreground">
              ${(payload[0].payload.actual / 1000).toFixed(0)}K
            </span>
          </div>
        )}
        {payload[0]?.payload?.predicted && (
          <>
            <div className="flex justify-between items-center mb-1">
              <span className="text-muted-foreground text-sm">Predicted</span>
              <span className="font-mono font-semibold text-primary">
                ${(payload[0].payload.predicted / 1000).toFixed(0)}K
              </span>
            </div>
            {payload[0].payload.lowerBound && payload[0].payload.upperBound && (
              <div className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                Range: ${(payload[0].payload.lowerBound / 1000).toFixed(0)}K - $
                {(payload[0].payload.upperBound / 1000).toFixed(0)}K
              </div>
            )}
          </>
        )}
        {isPredicted && (
          <div className="mt-2 pt-2 border-t border-border">
            <span className="text-xs text-primary/80 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              AI Prediction
            </span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export const SalesChart = () => {
  return (
    <div className="glass-card p-6 animate-fade-up-delay-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Revenue Forecast</h3>
          <p className="text-sm text-muted-foreground">Historical data with Q4 predictions</p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary/60" />
            <span className="text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-muted-foreground">Predicted</span>
          </div>
        </div>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={combinedData}
            margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(174 72% 56%)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(174 72% 56%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(174 72% 56%)" stopOpacity={0.2} />
                <stop offset="100%" stopColor="hsl(174 72% 56%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(174 72% 56%)" stopOpacity={0.1} />
                <stop offset="100%" stopColor="hsl(174 72% 56%)" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="4 4" 
              stroke="hsl(222 30% 16%)" 
              vertical={false}
            />
            
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215 20% 55%)', fontSize: 12 }}
              dy={10}
            />
            
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215 20% 55%)', fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}K`}
              dx={-10}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <ReferenceLine 
              x="Sep" 
              stroke="hsl(174 72% 56%)" 
              strokeDasharray="4 4"
              strokeOpacity={0.5}
              label={{
                value: "Forecast Start",
                position: "top",
                fill: "hsl(174 72% 56%)",
                fontSize: 11,
              }}
            />
            
            {/* Confidence band */}
            <Area
              type="monotone"
              dataKey="upperBound"
              stroke="none"
              fill="url(#confidenceBand)"
              fillOpacity={1}
            />
            <Area
              type="monotone"
              dataKey="lowerBound"
              stroke="none"
              fill="hsl(222 47% 6%)"
              fillOpacity={1}
            />
            
            {/* Actual sales */}
            <Area
              type="monotone"
              dataKey="actual"
              stroke="hsl(174 72% 56%)"
              strokeWidth={2}
              fill="url(#actualGradient)"
              dot={{ fill: 'hsl(174 72% 56%)', strokeWidth: 0, r: 4 }}
              activeDot={{ fill: 'hsl(174 72% 56%)', strokeWidth: 2, stroke: 'hsl(222 47% 6%)', r: 6 }}
            />
            
            {/* Predicted sales */}
            <Area
              type="monotone"
              dataKey="predicted"
              stroke="hsl(174 72% 56%)"
              strokeWidth={2}
              strokeDasharray="6 4"
              fill="url(#predictedGradient)"
              dot={{ fill: 'hsl(222 47% 6%)', stroke: 'hsl(174 72% 56%)', strokeWidth: 2, r: 4 }}
              activeDot={{ fill: 'hsl(174 72% 56%)', strokeWidth: 2, stroke: 'hsl(222 47% 6%)', r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
