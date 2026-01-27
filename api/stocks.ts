import { supabase } from "@/lib/supabase";
import { EnrichedStock, StockHolding } from "@/types/stocks";

const TABLE_NAME = 'portfolio';

//***************** *************** *****************//
//***************** CRUD OPERATIONS *****************//
//***************** *************** *****************//
export const fetchPortfolio = async () => {
  const { data, error } = await supabase
    .from(TABLE_NAME).select('*').order('symbol', { ascending: true });

  if (error) throw error;
  return data as StockHolding[];
};

export const addToPortfolio = async (userId: string, symbol: string, name: string, shares: number, type: 'stock' | 'etf' | 'crypto') => {
    const { error } = await supabase.from(TABLE_NAME).insert({
        user_id: userId,
        symbol: symbol.toUpperCase(),
        name,
        shares,
        asset_type: type
    });
    if (error) throw error;
};

export const updatePortfolio = async (id: string, shares: number, type: string) => {
    const { error } = await supabase.from(TABLE_NAME).update({ shares, asset_type: type }).eq('id', id);
        
    if (error) throw error;
};

export const removeFromPortfolio = async (id: string) => {
    const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);
    if (error) throw error;
};

export const bulkImportPortfolio = async (userId: string, stocks: { symbol: string, name: string, shares: number }[]) => {
    const records = stocks.map(s => ({
        user_id: userId,
        symbol: s.symbol.toUpperCase(),
        name: s.name,
        shares: s.shares
    }));

    const { error } = await supabase.from(TABLE_NAME).insert(records);
    if (error) throw error;
};

//***************** **************** *****************//
//***************** EXTRA OPERATIONS *****************//
//***************** **************** *****************//
export const fetchLivePrices = async (holdings: StockHolding[]): Promise<EnrichedStock[]> => {
  const promises = holdings.map(async (stock) => {
    try {
      // Yahoo Finance Chart Endpoint (Free, Supports Global Markets)
      const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${stock.symbol}?interval=1d`);
      const json = await response.json();
      const result = json.chart?.result?.[0];

      if (!result || !result.meta) {
          console.warn(`⚠️ Yahoo data missing for: ${stock.symbol}`);
          return { ...stock, price: 0, change_percent: 0, value: 0 };
      }

      const price = result.meta.regularMarketPrice || 0;
      const prevClose = result.meta.chartPreviousClose || price;
      
      let change = 0;
      if (prevClose > 0) {
          change = ((price - prevClose) / prevClose) * 100;
      }

      return {
        ...stock,
        price,
        change_percent: change,
        value: price * stock.shares
      };
    } catch (e) {
      console.error(`Failed to fetch price for ${stock.symbol}`, e);
      return { ...stock, price: 0, change_percent: 0, value: 0 };
    }
  });

  return Promise.all(promises);
};