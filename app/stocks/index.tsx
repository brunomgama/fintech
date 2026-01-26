import { fetchLivePrices, fetchPortfolio, removeFromPortfolio } from "@/api/stocks";
import { EnrichedStock } from "@/types/stocks";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Stocks() {
  const router = useRouter();
  const [stocks, setStocks] = useState<EnrichedStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  const totalValue = stocks.reduce((sum, s) => sum + s.value, 0);
  const todayGain = stocks.reduce((sum, s) => sum + (s.value * (s.change_percent / 100)), 0);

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

  const handleLongPress = (id: string, symbol: string) => {
      Alert.alert("Delete Asset", `Remove ${symbol} from portfolio?`, [
          { text: "Cancel", style: 'cancel' },
          { text: "Delete", style: 'destructive', onPress: async () => {
              await removeFromPortfolio(id);
              loadData(); 
          }}
      ])
  };

  const etfs = stocks.filter(s => s.asset_type === 'etf');
  const singleStocks = stocks.filter(s => s.asset_type !== 'etf');

  const AssetList = ({ title, items }: { title: string, items: EnrichedStock[] }) => {
    if (items.length === 0) return null;
    return (
        <View className="mb-6">
             <Text className="text-xl font-bold text-gray-900 mb-4 px-6">{title}</Text>
             {items.map((stock) => (
                <TouchableOpacity key={stock.id} onPress={() => router.push({ pathname: "/stocks/[id]",
                        params: { id: stock.id,symbol: stock.symbol, name: stock.name, shares: stock.shares.toString(),
                            asset_type: stock.asset_type, price: stock.price,change: stock.change_percent, icon: "logo-usd" }})}
                    onLongPress={() => handleLongPress(stock.id, stock.symbol)} activeOpacity={0.7}
                    className="flex-row items-center justify-between py-4 mx-6 border-b border-gray-50">
                    <View className="flex-row items-center flex-1">
                        <View className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center mr-3">
                            <Text className="font-bold text-xs">{stock.symbol.substring(0,2)}</Text>
                        </View>
                        <View>
                            <Text className="text-base font-bold text-gray-900">{stock.name}</Text>
                            <Text className="text-xs text-gray-400 font-bold tracking-wider">{stock.shares} shares</Text>
                        </View>
                    </View>

                    <View className="items-end">
                        <Text className="text-base font-bold text-gray-900">
                            {stock.value.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
                        </Text>
                        <View className="flex-row items-center">
                            <Text className={`text-xs font-bold ml-1 ${stock.change_percent >= 0 ? "text-green-600" : "text-red-600"}`}>
                                {stock.change_percent > 0 ? '+' : ''}{stock.change_percent.toFixed(2)}%
                            </Text>
                        </View>
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    )
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      <View className="px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-4xl font-bold text-gray-900 ml-2">Portfolio</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/stocks/manage")} className="bg-black w-12 h-12 rounded-full items-center justify-center shadow-lg">
            <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData(); }} />}>
        
        <View className="px-6 mt-8">
            <Text className="text-gray-400 font-bold text-xs tracking-widest uppercase">Total Net Worth</Text>
            <Text className="text-5xl font-black text-gray-900 mt-2">
                {totalValue.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>

            <View className="flex-row mt-3">
                <View className={`px-3 py-1.5 rounded-full flex-row items-center ${todayGain >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Ionicons name={todayGain >= 0 ? "arrow-up" : "arrow-down"} size={12} color={todayGain >= 0 ? "green" : "red"} />
                    <Text className={`font-bold text-xs ml-1 ${todayGain >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                        {todayGain >= 0 ? '+' : ''}${Math.abs(todayGain).toFixed(2)} Today
                    </Text>
                </View>
            </View>
        </View>

        <View className="border-b border-gray-100 my-6 mx-6" />

        {loading ? (
            <ActivityIndicator size="large" color="black" className="mt-10" />
        ) : stocks.length === 0 ? (
            <View className="px-6">
                <Text className="text-gray-400">No stocks yet. Tap + to add.</Text>
            </View>
        ) : (
            <>
                <AssetList title="ETFs" items={etfs} />
                <AssetList title="Stocks" items={singleStocks} />
            </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}