import { Lightbulb, ArrowRight, TrendingUp, AlertTriangle, Zap } from "lucide-react";

const insights = [
  {
    type: "opportunity",
    icon: TrendingUp,
    title: "Smart Home Hub is trending",
    description: "64% projected growth. Consider increasing inventory for Q4.",
    color: "text-success",
  },
  {
    type: "warning",
    icon: AlertTriangle,
    title: "Cloud Storage declining",
    description: "16% decline predicted. Review pricing strategy.",
    color: "text-warning",
  },
  {
    type: "insight",
    icon: Zap,
    title: "Holiday season boost",
    description: "Historical data shows 35% spike in December. Prepare campaigns.",
    color: "text-primary",
  },
];

export const InsightPanel = () => {
  return (
    <div className="glass-card p-6 animate-fade-up-delay-3">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
      </div>
      
      <div className="space-y-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div 
              key={index}
              className="group p-4 rounded-lg bg-muted/50 hover:bg-muted transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-background ${insight.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground mb-1">{insight.title}</p>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
