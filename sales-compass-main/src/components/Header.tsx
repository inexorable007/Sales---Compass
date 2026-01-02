import { BarChart3, Sparkles, Calendar } from "lucide-react";

export const Header = () => {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary-glow glow-primary">
              <BarChart3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
                SalesCast
                <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-primary/10 text-primary flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  AI Powered
                </span>
              </h1>
              <p className="text-sm text-muted-foreground">Predictive Sales Analytics</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="glass-card px-4 py-2 flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Q4 2024 Forecast</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
