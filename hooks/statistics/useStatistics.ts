import { fetchExpenses, processCategories, processChartData } from "@/api/stats";
import { Timeframe } from "@/types/stats";
import { useCallback, useEffect, useState } from "react";

export function useStatistics() {
  const [selectedTab, setSelectedTab] = useState<Timeframe>("Monthly");
  const [allExpenses, setAllExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [chartData, setChartData] = useState<any[]>([]);
  const [breakdown, setBreakdown] = useState<any[]>([]);
  const [totalSpent, setTotalSpent] = useState(0);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchExpenses();
      setAllExpenses(data);
    } catch (e) {
      console.error("Error loading stats:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (loading) return;

    // A. Chart Data
    const chart = processChartData(allExpenses, selectedTab);
    setChartData(chart);

    // B. Total Spent (based on the view)
    const viewTotal = chart.reduce((sum, item) => sum + item.amount, 0);
    setTotalSpent(viewTotal);

    // C. Categories Breakdown
    const cats = processCategories(allExpenses);
    setBreakdown(cats);

  }, [selectedTab, allExpenses, loading]);

  return {
    selectedTab,
    setSelectedTab,
    chartData,
    breakdown,
    totalSpent,
    loading,
    refresh: loadData
  };
}