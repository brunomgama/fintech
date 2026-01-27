import { fetchLivePrices, fetchPortfolio, removeFromPortfolio } from "@/api/stocks";
import { EnrichedStock } from "@/types/stocks";
import { useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Alert } from "react-native";

export function usePortfolio() {
  const [stocks, setStocks] = useState<EnrichedStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const holdings = await fetchPortfolio();
      const liveData = await fetchLivePrices(holdings); 
      setStocks(liveData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const refresh = () => {
    setRefreshing(true);
    loadData();
  };

  const removeAsset = (id: string, symbol: string) => {
    Alert.alert("Delete Asset", `Remove ${symbol} from portfolio?`, [
      { text: "Cancel", style: 'cancel' },
      { text: "Delete", style: 'destructive', onPress: async () => {
          await removeFromPortfolio(id);
          loadData(); 
      }}
    ]);
  };

  const stats = useMemo(() => {
    const totalValue = stocks.reduce((sum, s) => sum + s.value, 0);
    const todayGain = stocks.reduce((sum, s) => sum + (s.value * (s.change_percent / 100)), 0);
    return { totalValue, todayGain };
  }, [stocks]);

  const groups = useMemo(() => ({
    etfs: stocks.filter(s => s.asset_type === 'etf'),
    singleStocks: stocks.filter(s => s.asset_type !== 'etf'),
    crypto: stocks.filter(s => s.asset_type === 'crypto')
  }), [stocks]);

  return {
    stocks,
    loading,
    refreshing,
    refresh,
    removeAsset,
    stats,
    groups
  };
}