import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StockDetails() {
  const router = useRouter();
  
  const params = useLocalSearchParams();
  const { symbol, name, price, change, icon } = params;

  const currentPrice = Number(price);
  const priceChange = Number(change);
  const isPositive = priceChange >= 0;

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      
      {/* Custom Header */}
      <View className="px-6 py-4 flex-row justify-between items-center">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 rounded-full items-center justify-center">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        
        <View className="items-center">
            <Text className="font-bold text-lg">{symbol}</Text>
        </View>

        <TouchableOpacity className="w-10 h-10 items-center justify-center">
          <Ionicons name="star-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Price Hero Section */}
        <View className="px-6 mt-6 items-center">
             <View className="w-16 h-16 bg-gray-50 rounded-full items-center justify-center mb-4">
                <Ionicons name={icon as any} size={32} color="black" />
            </View>
            <Text className="text-gray-500 font-bold text-sm tracking-widest mb-1">{name}</Text>
            <Text className="text-5xl font-black text-gray-900">${currentPrice.toFixed(2)}</Text>
            
            <View className={`flex-row items-center mt-2 px-4 py-1 rounded-full ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
                <Ionicons name={isPositive ? "arrow-up" : "arrow-down"} size={14} color={isPositive ? "green" : "red"} />
                <Text className={`font-bold ml-1 ${isPositive ? "text-green-700" : "text-red-700"}`}>
                    ${Math.abs(priceChange * 1.5).toFixed(2)} ({Math.abs(priceChange)}%)
                </Text>
            </View>
        </View>

        {/* Big Chart Area */}
        <View className="h-64 w-full mt-10 mb-8">
             <Image 
                source={{ uri: `https://quickchart.io/chart?c={type:'sparkline',data:[120,130,110,140,150,140,160,170,165,180,175,190],options:{lineColor:'${isPositive ? 'black' : 'red'}',lineWidth:2,fill:true,backgroundColor:'rgba(0,0,0,0.05)'}}` }} 
                className="w-full h-full"
                resizeMode="cover"
            />
        </View>

        {/* Timeframe Selectors */}
        <View className="flex-row justify-between px-8 mb-8">
            {["1D", "1W", "1M", "3M", "1Y", "ALL"].map((t, i) => (
                <TouchableOpacity key={t} className={`px-4 py-2 rounded-full ${i === 2 ? "bg-black" : "bg-gray-100"}`}>
                    <Text className={`font-bold text-xs ${i === 2 ? "text-white" : "text-gray-500"}`}>{t}</Text>
                </TouchableOpacity>
            ))}
        </View>

        {/* Statistics Grid */}
        <View className="px-6">
            <Text className="text-xl font-bold mb-4 text-gray-900">Market Stats</Text>
            <View className="flex-row flex-wrap justify-between">
                {[
                    { label: "Market Cap", value: "$2.8T" },
                    { label: "Volume", value: "45.2M" },
                    { label: "P/E Ratio", value: "28.5" },
                    { label: "High (52w)", value: "$198.20" },
                    { label: "Low (52w)", value: "$124.10" },
                    { label: "Div Yield", value: "0.54%" },
                ].map((stat, i) => (
                    <View key={i} className="w-[48%] bg-gray-50 p-4 rounded-2xl mb-4">
                        <Text className="text-gray-400 font-bold text-xs uppercase mb-1">{stat.label}</Text>
                        <Text className="text-gray-900 font-bold text-lg">{stat.value}</Text>
                    </View>
                ))}
            </View>
        </View>

      </ScrollView>

      {/* Buy Button Footer */}
      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity className="bg-black w-full py-5 rounded-full items-center shadow-lg">
            <Text className="text-white font-bold text-lg">Buy {symbol}</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}