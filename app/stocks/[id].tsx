import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StockDetails() {
  const router = useRouter();
  
  const params = useLocalSearchParams();
  const { id, symbol, name, price, change, icon, shares } = params;

  const currentPrice = Number(price);
  const priceChange = Number(change);
  const isPositive = priceChange >= 0;

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      
      {/* HEADER */}
      <View className="px-6 py-4 flex-row justify-between items-center">
        <TouchableOpacity onPress={() => router.back()} 
          className="w-10 h-10 rounded-full items-center justify-center bg-gray-50">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        
        <Text className="font-bold text-lg">{symbol}</Text>

        <TouchableOpacity onPress={() => router.push({pathname: "/stocks/manage", 
          params: { id, symbol, name, shares }})} 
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
            
            <View className={`flex-row items-center mt-2 px-4 py-1 rounded-full ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
                <Ionicons name={isPositive ? "arrow-up" : "arrow-down"} size={14} color={isPositive ? "green" : "red"} />
                <Text className={`font-bold ml-1 ${isPositive ? "text-green-700" : "text-red-700"}`}>
                    {(priceChange * 1.5).toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })} - {Math.abs(priceChange).toFixed(2)}%
                </Text>
            </View>
        </View>

        {/* MOCK CHART */}
        <View className="h-64 w-full mt-10 mb-8">
             <Image 
                source={{ uri: `https://quickchart.io/chart?c={type:'sparkline',data:[120,130,110,140,150,140,160,170,165,180,175,190],options:{lineColor:'${isPositive ? 'black' : 'red'}',lineWidth:2,fill:true,backgroundColor:'rgba(0,0,0,0.05)'}}` }} 
                className="w-full h-full" resizeMode="cover"/>
        </View>

        {/* STATS GRID */}
        <View className="px-6">
            <Text className="text-xl font-bold mb-4 text-gray-900">Market Stats</Text>
            <View className="flex-row flex-wrap justify-between">
                {[
                    { label: "Market Cap", value: "$2.8T" },
                    { label: "Volume", value: "45.2M" },
                    { label: "P/E Ratio", value: "28.5" },
                ].map((stat, i) => (
                    <View key={i} className="w-[30%] bg-gray-50 p-3 rounded-2xl mb-4 items-center">
                        <Text className="text-gray-400 font-bold text-[10px] uppercase mb-1">{stat.label}</Text>
                        <Text className="text-gray-900 font-bold text-sm">{stat.value}</Text>
                    </View>
                ))}
            </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}