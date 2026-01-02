import { Header } from "@/components/Header";
import { MetricCard } from "@/components/MetricCard";
import { SalesChart } from "@/components/SalesChart";
import { ProductCard } from "@/components/ProductCard";
import { InsightPanel } from "@/components/InsightPanel";
import { ModelInfo } from "@/components/ModelInfo";
import { metrics, topProducts } from "@/data/salesData";
import { DollarSign, TrendingUp, Package, Target } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Ambient glow effect */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-50"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, hsl(174 72% 56% / 0.08), transparent 50%)",
        }}
      />
      
      <Header />
      
      <main className="container mx-auto px-6 py-8 relative">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="animate-fade-up">
            <MetricCard
              title="Current Revenue"
              value={metrics.totalRevenue}
              prefix="$"
              icon={<DollarSign className="w-5 h-5" />}
            />
          </div>
          <div className="animate-fade-up-delay-1">
            <MetricCard
              title="Q4 Projected"
              value={metrics.projectedRevenue}
              prefix="$"
              trend={metrics.avgGrowth}
              icon={<TrendingUp className="w-5 h-5" />}
            />
          </div>
          <div className="animate-fade-up-delay-2">
            <MetricCard
              title="Products Analyzed"
              value={metrics.productsAnalyzed}
              icon={<Package className="w-5 h-5" />}
            />
          </div>
          <div className="animate-fade-up-delay-3">
            <MetricCard
              title="Model Accuracy"
              value={metrics.modelAccuracy}
              suffix="%"
              icon={<Target className="w-5 h-5" />}
            />
          </div>
        </div>
        
        {/* Main Chart */}
        <div className="mb-8">
          <SalesChart />
        </div>
        
        {/* Products & Insights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Products */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-foreground">Top Performing Products</h2>
              <span className="text-sm text-muted-foreground">Q4 Predictions</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className="animate-slide-in-right"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard product={product} rank={index + 1} />
                </div>
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <InsightPanel />
            <ModelInfo />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
