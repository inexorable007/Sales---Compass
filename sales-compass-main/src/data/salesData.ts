export interface SalesDataPoint {
  month: string;
  actual?: number;
  predicted?: number;
  lowerBound?: number;
  upperBound?: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  currentSales: number;
  predictedSales: number;
  confidence: number;
  trend: number;
  sparklineData: number[];
}

export const historicalData: SalesDataPoint[] = [
  { month: "Jan", actual: 42000 },
  { month: "Feb", actual: 38000 },
  { month: "Mar", actual: 55000 },
  { month: "Apr", actual: 47000 },
  { month: "May", actual: 62000 },
  { month: "Jun", actual: 58000 },
  { month: "Jul", actual: 71000 },
  { month: "Aug", actual: 68000 },
  { month: "Sep", actual: 82000 },
];

export const predictedData: SalesDataPoint[] = [
  { month: "Sep", actual: 82000, predicted: 82000, lowerBound: 82000, upperBound: 82000 },
  { month: "Oct", predicted: 89000, lowerBound: 82000, upperBound: 96000 },
  { month: "Nov", predicted: 105000, lowerBound: 94000, upperBound: 116000 },
  { month: "Dec", predicted: 125000, lowerBound: 108000, upperBound: 142000 },
];

export const topProducts: Product[] = [
  {
    id: "1",
    name: "Premium Widget Pro",
    category: "Electronics",
    currentSales: 28500,
    predictedSales: 42000,
    confidence: 94,
    trend: 47.4,
    sparklineData: [12, 15, 14, 18, 22, 25, 28],
  },
  {
    id: "2",
    name: "Smart Home Hub",
    category: "Smart Devices",
    currentSales: 19200,
    predictedSales: 31500,
    confidence: 89,
    trend: 64.1,
    sparklineData: [8, 10, 12, 14, 15, 18, 19],
  },
  {
    id: "3",
    name: "Eco-Friendly Kit",
    category: "Sustainability",
    currentSales: 15800,
    predictedSales: 22000,
    confidence: 87,
    trend: 39.2,
    sparklineData: [6, 8, 9, 11, 12, 14, 16],
  },
  {
    id: "4",
    name: "Wireless Charger X",
    category: "Accessories",
    currentSales: 12400,
    predictedSales: 18500,
    confidence: 91,
    trend: 49.2,
    sparklineData: [5, 7, 8, 9, 10, 11, 12],
  },
  {
    id: "5",
    name: "Cloud Storage Plan",
    category: "Services",
    currentSales: 9800,
    predictedSales: 8200,
    confidence: 85,
    trend: -16.3,
    sparklineData: [11, 10, 10, 9, 10, 9, 10],
  },
];

export const metrics = {
  totalRevenue: 523000,
  projectedRevenue: 689000,
  avgGrowth: 31.7,
  topPerformerGrowth: 64.1,
  modelAccuracy: 92,
  productsAnalyzed: 147,
};
