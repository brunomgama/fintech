import CategoryRow from "@/components/stats/CategoryRow";
import { ExpenseChart } from "@/components/stats/ExpenseChart";
import { TimeframeSelector } from "@/components/stats/TimeframSelector";
import { useStatistics } from "@/hooks/statistics/useStatistics";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Statistics() {
  const router = useRouter();
  const { selectedTab, setSelectedTab, chartData, breakdown, totalSpent, loading, refresh } = useStatistics();

  useFocusEffect(useCallback(() => { refresh(); }, []));

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* HEADER */}
      <View className="px-6 pt-2 pb-6 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-4xl font-bold text-gray-900">Analysis</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        
        {/* TOTAL SPENT */}
        <View className="px-6 mb-6">
            <Text className="text-5xl font-black text-gray-900 tracking-tight">
                {totalSpent.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>
            <Text className="text-gray-400 font-bold tracking-widest text-xs uppercase mt-1">
                Total Spent ({selectedTab})
            </Text>
        </View>

        {/* CONTROLS */}
        <TimeframeSelector selected={selectedTab} onSelect={setSelectedTab} />
        <ExpenseChart data={chartData} loading={loading} />

        {/* BREAKDOWN LIST */}
        <View className="px-6">
            <Text className="text-2xl font-bold text-gray-900 mb-6">Breakdown</Text>
            <View className="space-y-6">
                {breakdown.length === 0 && !loading ? (
                    <Text className="text-gray-400 italic">No expenses recorded.</Text>
                ) : (
                    breakdown.map((cat, index) => (<CategoryRow key={index} category={cat} />))
                )}
            </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}