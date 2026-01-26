import { CategoryBreakdown, ChartData, fetchExpenses, processCategories, processChartData, Timeframe } from "@/api/stats";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Statistics() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<Timeframe>("Monthly");
  
  const [allExpenses, setAllExpenses] = useState<any[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [breakdown, setBreakdown] = useState<CategoryBreakdown[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalSpent, setTotalSpent] = useState(0);

  const loadData = async () => {
    try {
        const data = await fetchExpenses();
        setAllExpenses(data);
    } catch (e) {
        console.error("Error loading stats:", e);
    } finally {
        setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { loadData(); }, []));

  useFocusEffect(useCallback(() => {
    if (allExpenses.length === 0 && !loading) return;

    const chart = processChartData(allExpenses, selectedTab);
    setChartData(chart);

    const viewTotal = chart.reduce((sum, item) => sum + item.amount, 0);
    setTotalSpent(viewTotal);

    const cats = processCategories(allExpenses);
    setBreakdown(cats);

  }, [selectedTab, allExpenses, loading]));

  const maxChartValue = Math.max(...chartData.map(d => d.amount), 1);

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* HEADER */}
      <View className="px-6 pt-2 pb-6 flex-row justify-between items-start">
        <View className="flex-row items-center">
            <TouchableOpacity onPress={() => router.back()} className="mr-4">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <View>
                <Text className="text-4xl font-bold text-gray-900">Analysis</Text>
            </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        
        {/* TOTAL SPENT CARD */}
        <View className="px-6 mb-6">
            <Text className="text-5xl font-black text-gray-900 tracking-tight">
                {totalSpent.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>
            <Text className="text-gray-400 font-bold tracking-widest text-xs uppercase mt-1">
                Total Spent ({selectedTab})
            </Text>
        </View>

        {/* TIMEFRAME SWITCHER */}
        <View className="px-6 mb-8">
            <View className="flex-row bg-gray-100 p-1 rounded-2xl">
                {(["Weekly", "Monthly", "Yearly"] as Timeframe[]).map((tab) => (
                    <TouchableOpacity key={tab} onPress={() => setSelectedTab(tab)} className={`flex-1 py-2 items-center rounded-xl ${selectedTab === tab ? "bg-white shadow-sm" : ""}`}>
                        <Text className={`text-xs font-bold ${selectedTab === tab ? "text-gray-900" : "text-gray-400"}`}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>

        {/* BAR CHART */}
        <View className="px-6 mb-10">
            {loading ? (
                <ActivityIndicator size="large" color="black" className="h-48" />
            ) : (
                <View className="h-48 flex-row items-end justify-between space-x-2">
                    {chartData.map((item, index) => {
                        const heightPercent = (item.amount / maxChartValue) * 100;
                        const isCurrent = index === chartData.length - 1;
                        
                        return (
                            <View key={index} className="flex-1 items-center space-y-2">
                                <View className="w-full bg-gray-100 rounded-t-lg overflow-hidden justify-end h-full rounded-b-lg">
                                     <View style={{ height: `${heightPercent}%` }} className="w-full bg-black rounded-t-lg min-h-[4px]" />
                                </View>
                                <Text className={`text-[10px] font-bold ${isCurrent ? "text-gray-900" : "text-gray-400"}`}>
                                    {item.label}
                                </Text>
                            </View>
                        );
                    })}
                </View>
            )}
        </View>

        {/* BREAKDOWN LIST */}
        <View className="px-6">
            <Text className="text-2xl font-bold text-gray-900 mb-6">Breakdown</Text>
            <View className="space-y-6">
                {breakdown.length === 0 && !loading ? (
                    <Text className="text-gray-400 italic">No expenses recorded.</Text>
                ) : (
                    breakdown.map((cat, index) => (
                        <View key={index}>
                            <View className="flex-row items-center justify-between mb-3">
                                <View className="flex-row items-center flex-1">
                                    <View className="w-12 h-12 rounded-full bg-black items-center justify-center mr-4">
                                        <Ionicons name={cat.icon as any || "pricetag"} size={20} color="white" />
                                    </View>
                                    <View>
                                        <Text className="text-lg font-bold text-gray-900">{cat.name}</Text>
                                        <Text className="text-xs text-gray-400 font-medium">{cat.count} transactions</Text>
                                    </View>
                                </View>
                                <Text className="text-2xl font-bold text-gray-900">{cat.percentage}%</Text>
                            </View>
                            
                            {/* Progress Bar */}
                            <View className="h-3 bg-gray-100 rounded-full w-full overflow-hidden mb-2">
                                <View style={{ width: `${cat.percentage}%` }} className="h-full bg-black rounded-full" />
                            </View>
                            
                            <Text className="text-xs text-gray-400 font-medium">${cat.total.toFixed(2)} total</Text>
                        </View>
                    ))
                )}
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}