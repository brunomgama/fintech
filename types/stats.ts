export type Timeframe = "Daily" | "Weekly" | "Monthly" | "Yearly";

export interface ChartData {
  label: string;
  amount: number;
}

export interface CategoryBreakdown {
  id: string;
  name: string;
  icon: string;
  total: number;
  percentage: number;
  count: number;
}