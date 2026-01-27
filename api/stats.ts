import { supabase } from "@/lib/supabase";
import { CategoryBreakdown, ChartData, Timeframe } from "@/types/stats";
import dayjs from "dayjs";

const TABLE_NAME = 'transactions';

//***************** *************** *****************//
//***************** CRUD OPERATIONS *****************//
//***************** *************** *****************//
export const fetchExpenses = async () => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(`*, category:categories ( name, icon, type )`)
    .order('date', { ascending: true });

  if (error) throw error;

  return data.filter((t: any) => t.category?.type === 'expense');
};

//***************** **************** *****************//
//***************** EXTRA OPERATIONS *****************//
//***************** **************** *****************//
export const processChartData = (transactions: any[], timeframe: Timeframe) => {
  const now = dayjs();
  let data: ChartData[] = [];
  
  if (timeframe === "Weekly") {
    for (let i = 6; i >= 0; i--) {
      const date = now.subtract(i, 'day');
      const dayLabel = date.format('ddd');
      
      const total = transactions
        .filter(t => dayjs(t.date).isSame(date, 'day'))
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      data.push({ label: dayLabel, amount: total });
    }
  } 
  else if (timeframe === "Monthly") {
    for (let i = 5; i >= 0; i--) {
      const date = now.subtract(i, 'month');
      const monthLabel = date.format('MMM');
      
      const total = transactions
        .filter(t => dayjs(t.date).isSame(date, 'month'))
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      data.push({ label: monthLabel, amount: total });
    }
  } 
  else if (timeframe === "Yearly") {
    for (let i = 4; i >= 0; i--) {
      const date = now.subtract(i, 'year');
      const yearLabel = date.format("'YY");
      
      const total = transactions
        .filter(t => dayjs(t.date).isSame(date, 'year'))
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      data.push({ label: yearLabel, amount: total });
    }
  }

  return data;
};

export const processCategories = (transactions: any[]) => {
  const totalSpent = transactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const groups: Record<string, CategoryBreakdown> = {};

  transactions.forEach(t => {
    const catName = t.category?.name || "Uncategorized";
    const catIcon = t.category?.icon || "help-circle";
    
    if (!groups[catName]) {
      groups[catName] = { 
          id: t.category_id, 
          name: catName, 
          icon: catIcon, 
          total: 0, 
          percentage: 0, 
          count: 0 
      };
    }
    groups[catName].total += Math.abs(t.amount);
    groups[catName].count += 1;
  });

  return Object.values(groups)
    .map(g => ({
      ...g,
      percentage: totalSpent > 0 ? Math.round((g.total / totalSpent) * 100) : 0
    }))
    .sort((a, b) => b.total - a.total); 
};