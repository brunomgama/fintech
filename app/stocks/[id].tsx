import StatCard from "@/components/stocks/StatCard";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StockDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { id, symbol, name, price, change, shares, asset_type } = params;

  const currentPrice = Number(price) || 0;
  const priceChange = Number(change) || 0;
  const isPositive = priceChange >= 0;

  const chartColor = isPositive ? 'black' : 'red';

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      
      {/* HEADER */}
      <View className="px-6 py-4 flex-row justify-between items-center">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 rounded-full items-center justify-center bg-gray-50">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        
        <View className="items-center">
            <Text className="font-bold text-lg">{symbol}</Text>
            <Text className="text-xs text-gray-400 font-medium uppercase">{asset_type}</Text>
        </View>

        <TouchableOpacity onPress={() => router.push({ pathname: "/stocks/manage", params: { id, symbol, name, shares, asset_type } })} 
            className="w-10 h-10 items-center justify-center bg-gray-50 rounded-full">
          <Ionicons name="create-outline" size={20} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* PRICE HERO */}
        <View className="px-6 mt-6 items-center">
            <Text className="text-gray-500 font-bold text-sm tracking-widest mb-1">{name}</Text>
            <Text className="text-5xl font-black text-gray-900">
              {currentPrice.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>
            
            <View className={`flex-row items-center mt-3 px-4 py-1.5 rounded-full ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
                <Ionicons name={isPositive ? "arrow-up" : "arrow-down"} size={14} color={isPositive ? "green" : "red"} />
                <Text className={`font-bold ml-1 ${isPositive ? "text-green-700" : "text-red-700"}`}>
                    {(currentPrice * (priceChange/100)).toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })} ({Math.abs(priceChange).toFixed(2)}%)
                </Text>
            </View>
        </View>

        {/* MOCK CHART - QuickChart.io Sparkline */}
        <View className="h-64 w-full mt-12 mb-8 opacity-90">
             <Image source={{ uri: `https://quickchart.io/chart?c={type:'sparkline',data:[100, 102, 98, 105, 108, 106, 110, 115, 112, 118, 120, 122, 119, 125],options:{lineColor:'${chartColor}',lineWidth:2.5,fill:true,backgroundColor:'rgba(0,0,0,0.02)'}}` }} 
                className="w-full h-full" resizeMode="cover"/>
        </View>

        {/* MARKET STATS */}
        <View className="px-6">
            <Text className="text-xl font-bold mb-4 text-gray-900">Market Stats</Text>
            <View className="flex-row flex-wrap justify-between">
                <StatCard label="Market Cap" value="2.8T" />
                <StatCard label="Volume" value="45.2M" />
            </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}