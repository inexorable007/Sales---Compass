import { ConfidenceGauge } from "./ConfidenceGauge";
import { Brain, Database, Clock, RefreshCw } from "lucide-react";
import { metrics } from "@/data/salesData";

export const ModelInfo = () => {
  return (
    <div className="glass-card p-6 animate-fade-up-delay-3">
      <div className="flex items-center gap-2 mb-6">
        <Brain className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Model Performance</h3>
      </div>
      
      <div className="flex flex-col items-center mb-6">
        <ConfidenceGauge value={metrics.modelAccuracy} size={140} />
        <p className="text-sm text-muted-foreground mt-3">
          Based on 24-month historical validation
        </p>
      </div>
      
      <div className="space-y-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Database className="w-4 h-4" />
            <span className="text-sm">Products Analyzed</span>
          </div>
          <span className="font-mono font-semibold text-foreground">{metrics.productsAnalyzed}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Last Updated</span>
          </div>
          <span className="text-sm text-foreground">2 hours ago</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm">Update Frequency</span>
          </div>
          <span className="text-sm text-foreground">Daily</span>
        </div>
      </div>
      
      <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
        <p className="text-xs text-muted-foreground">
          <span className="text-primary font-medium">Algorithm:</span> SARIMA with XGBoost ensemble, 
          optimized for seasonal patterns and external factors.
        </p>
      </div>
    </div>
  );
};
