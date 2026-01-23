import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Updated data to match the screenshot vibes
const STOCKS = [
  { id: "1", symbol: "AAPL", name: "APPLE", price: 173.50, change: 1.2, shares: 10, icon: "logo-apple" },
  { id: "2", symbol: "TSLA", name: "TESLA", price: 240.10, change: 0.8, shares: 5, icon: "car-sport" },
  { id: "3", symbol: "NVDA", name: "NVIDIA", price: 460.15, change: 3.5, shares: 2, icon: "hardware-chip" },
  { id: "4", symbol: "MSFT", name: "MICRO", price: 330.00, change: 0.0, shares: 4, icon: "logo-microsoft" },
  { id: "5", symbol: "AMZN", name: "AMAZON", price: 127.12, change: -0.4, shares: 15, icon: "cart" },
];

export default function Stocks() {
  const router = useRouter();

  const handlePress = (stock: any) => {
    router.push({
      pathname: "/stocks/[id]", // Ensure you have created the file app/stocks/[id].tsx
      params: { ...stock }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* 1. Header Section - UPDATED */}
      <View className="px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center space-x-2">
            {/* Added TouchableOpacity and router.back() here */}
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-4xl font-bold text-gray-900 ml-2">Portfolio</Text>
        </View>

        <View className="absolute right-6">
          <TouchableOpacity className="bg-black w-12 h-12 rounded-full items-center justify-center shadow-lg">
              <Ionicons name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        
        {/* 2. Net Worth Section */}
        <View className="px-6 mt-8">
            <View className="flex-row justify-between items-center">
                <Text className="text-gray-400 font-bold text-xs tracking-widest uppercase">Total Net Worth</Text>
                <View className="flex-row items-center">
                    <Text className="text-gray-900 font-bold mr-1">+2.4%</Text>
                    <Ionicons name="arrow-up" size={12} color="black" />
                </View>
            </View>
            
            <View className="flex-row items-baseline mt-2">
                <Text className="text-5xl font-black text-gray-900">$124,592</Text>
                <Text className="text-3xl font-medium text-gray-400">.40</Text>
            </View>

            <View className="flex-row mt-3">
                <View className="bg-black px-3 py-1.5 rounded-full flex-row items-center">
                    <Text className="text-white font-bold text-xs">+$1,203.55</Text>
                    <Text className="text-gray-400 text-xs ml-2">Today's Gain</Text>
                </View>
            </View>
        </View>

        <View className="border-b border-gray-100 my-6 mx-6" />

        {/* 3. Search Bar */}
        <View className="px-6 mb-6">
            <View className="bg-white border border-gray-200 rounded-full px-4 py-3 flex-row items-center shadow-sm">
                <Ionicons name="search" size={20} color="gray" />
                <TextInput 
                    placeholder="Search assets..." 
                    className="flex-1 ml-3 text-gray-900"
                    placeholderTextColor="gray"
                />
            </View>
        </View>

        {/* 4. Filter Tabs */}
        <View className="flex-row px-6 mb-8 space-x-3">
            <TouchableOpacity className="bg-black px-6 py-2.5 rounded-full">
                <Text className="text-white font-bold">Holdings</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-white border border-gray-200 px-6 py-2.5 rounded-full">
                <Text className="text-gray-600 font-bold">Watchlist</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-white border border-gray-200 px-6 py-2.5 rounded-full">
                <Text className="text-gray-600 font-bold">Movers</Text>
            </TouchableOpacity>
        </View>

        {/* 5. Assets List */}
        <View className="px-6">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-gray-900">Your Assets</Text>
                <TouchableOpacity>
                    <Text className="text-gray-500 font-bold underline">View All</Text>
                </TouchableOpacity>
            </View>
            
            {STOCKS.map((stock) => (
                <TouchableOpacity 
                    key={stock.id} 
                    onPress={() => handlePress(stock)}
                    className="flex-row items-center justify-between py-4 border-b border-gray-50"
                >
                    {/* Left: Icon & Ticker */}
                    <View className="flex-row items-center flex-1">
                        <View className="w-12 h-12 bg-gray-50 rounded-full items-center justify-center mr-3">
                            <Ionicons name={stock.icon as any} size={24} color="black" />
                        </View>
                        <View>
                            <Text className="text-base font-bold text-gray-900">{stock.symbol}</Text>
                            <Text className="text-xs text-gray-400 font-bold tracking-wider">{stock.name}</Text>
                        </View>
                    </View>

                    {/* Middle: Sparkline Mock */}
                    <View className="w-20 h-10 justify-center items-center opacity-50">
                        <Image 
                            source={{ uri: `https://quickchart.io/chart?c={type:'sparkline',data:[${Math.random()*10},${Math.random()*10},${Math.random()*10},${Math.random()*10},${Math.random()*10}],options:{lineColor:'${stock.change >= 0 ? 'black' : 'gray'}',fill:false}}` }} 
                            className="w-full h-full"
                            resizeMode="contain"
                        />
                    </View>

                    {/* Right: Price & Percent */}
                    <View className="items-end min-w-[80px]">
                        <Text className="text-base font-bold text-gray-900">${stock.price.toFixed(2)}</Text>
                        <View className="flex-row items-center">
                            {stock.change !== 0 && (
                                <Ionicons 
                                    name={stock.change > 0 ? "arrow-up" : "arrow-down"} 
                                    size={10} 
                                    color={stock.change > 0 ? "green" : stock.change < 0 ? "red" : "gray"} 
                                />
                            )}
                            <Text className={`text-xs font-bold ml-1 ${
                                stock.change > 0 ? "text-green-600" : stock.change < 0 ? "text-red-600" : "text-gray-400"
                            }`}>
                                {Math.abs(stock.change)}%
                            </Text>
                        </View>
                    </View>
                </TouchableOpacity>
            ))}
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}