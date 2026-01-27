import AssetSection from "@/components/stocks/AssetSection";
import { usePortfolio } from "@/hooks/stocks/usePortfolio";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Stocks() {
  const router = useRouter();
  const { loading, refreshing, refresh, removeAsset, stats, groups, stocks } = usePortfolio();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* HEADER */}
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
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
        
        {/* NET WORTH CARD */}
        <View className="px-6 mt-8">
            <Text className="text-gray-400 font-bold text-xs tracking-widest uppercase">Total Net Worth</Text>
            <Text className="text-5xl font-black text-gray-900 mt-2">
                {stats.totalValue.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>

            <View className="flex-row mt-3">
                <View className={`px-3 py-1.5 rounded-full flex-row items-center ${stats.todayGain >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Ionicons name={stats.todayGain >= 0 ? "arrow-up" : "arrow-down"} size={12} color={stats.todayGain >= 0 ? "green" : "red"} />
                    <Text className={`font-bold text-xs ml-1 ${stats.todayGain >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                        {stats.todayGain >= 0 ? '+' : ''}${Math.abs(stats.todayGain).toFixed(2)} Today
                    </Text>
                </View>
            </View>
        </View>

        <View className="border-b border-gray-100 my-6 mx-6" />

        {/* LISTS */}
        {loading ? (
            <ActivityIndicator size="large" color="black" className="mt-10" />
        ) : stocks.length === 0 ? (
            <View className="px-6">
                <Text className="text-gray-400">No stocks yet. Tap + to add.</Text>
            </View>
        ) : (
            <>
                <AssetSection title="Cryptocurrency" items={groups.crypto} onRemove={removeAsset} />
                <AssetSection title="ETFs" items={groups.etfs} onRemove={removeAsset} />
                <AssetSection title="Stocks" items={groups.singleStocks} onRemove={removeAsset} />
            </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}