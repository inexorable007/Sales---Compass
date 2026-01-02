import { Product } from "@/data/salesData";
import { Sparkline } from "./Sparkline";
import { TrendingUp, TrendingDown, Target } from "lucide-react";

interface ProductCardProps {
  product: Product;
  rank: number;
}

export const ProductCard = ({ product, rank }: ProductCardProps) => {
  const isPositive = product.trend > 0;

  return (
    <div className="glass-card p-5 hover:bg-card-elevated/50 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
            #{rank}
          </div>
          <div>
            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {product.name}
            </h4>
            <p className="text-sm text-muted-foreground">{product.category}</p>
          </div>
        </div>
        <Sparkline 
          data={product.sparklineData} 
          positive={isPositive}
        />
      </div>
      
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Current</p>
          <p className="font-mono font-semibold text-foreground">
            ${(product.currentSales / 1000).toFixed(1)}K
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Predicted</p>
          <p className="font-mono font-semibold text-primary">
            ${(product.predictedSales / 1000).toFixed(1)}K
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Growth</p>
          <div className={`flex items-center gap-1 font-semibold ${
            isPositive ? "text-success" : "text-destructive"
          }`}>
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span className="font-mono">{Math.abs(product.trend).toFixed(1)}%</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="w-4 h-4" />
            <span>Confidence</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full transition-all duration-1000"
                style={{ width: `${product.confidence}%` }}
              />
            </div>
            <span className="font-mono text-sm text-foreground">{product.confidence}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
