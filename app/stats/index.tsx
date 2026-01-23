// Path: app/stats/index.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 1. Data Configuration
const DATA_SETS = {
  Weekly: [
    { label: "Mon", amount: 120, max: 200 },
    { label: "Tue", amount: 180, max: 200 },
    { label: "Wed", amount: 90, max: 200 },
    { label: "Thu", amount: 150, max: 200 },
    { label: "Fri", amount: 200, max: 200 },
    { label: "Sat", amount: 170, max: 200 },
    { label: "Sun", amount: 110, max: 200 },
  ],
  Monthly: [
    { label: "May", amount: 1800, max: 4000 },
    { label: "Jun", amount: 2500, max: 4000 },
    { label: "Jul", amount: 1500, max: 4000 },
    { label: "Aug", amount: 3200, max: 4000 },
    { label: "Sep", amount: 2100, max: 4000 },
    { label: "Oct", amount: 3800, max: 4000 },
  ],
  Yearly: [
    { label: "'19", amount: 35000, max: 60000 },
    { label: "'20", amount: 42000, max: 60000 },
    { label: "'21", amount: 38000, max: 60000 },
    { label: "'22", amount: 55000, max: 60000 },
    { label: "'23", amount: 48000, max: 60000 },
  ]
};

const CATEGORIES_BREAKDOWN = [
  { id: "1", name: "Housing", subtitle: "Rent, Utilities", percentage: 45, spent: 1912.50, limit: 2000, icon: "home" },
  { id: "2", name: "Food & Dining", subtitle: "Groceries, Restaurants", percentage: 28, spent: 1190.00, limit: 1200, icon: "restaurant" },
  { id: "3", name: "Transport", subtitle: "Uber, Gas", percentage: 15, spent: 637.50, limit: 800, icon: "car" },
  { id: "4", name: "Shopping", subtitle: "Clothing, Electronics", percentage: 12, spent: 510.00, limit: 600, icon: "bag-handle" },
];

// Define Type to prevent errors
type TabType = "Weekly" | "Monthly" | "Yearly";

export default function Statistics() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<TabType>("Monthly");
  
  // Get data dynamically
  const currentData = DATA_SETS[selectedTab];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* HEADER */}
      <View className="px-6 pt-2 pb-6 flex-row justify-between items-start">
        <View className="flex-row items-center">
            <TouchableOpacity onPress={() => router.back()} className="mr-4">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <View>
                {/* <Text className="text-xs font-bold text-gray-400 uppercase tracking-wide">Statistics</Text> */}
                <Text className="text-4xl font-bold text-gray-900">Analysis</Text>
            </View>
        </View>
        {/* <TouchableOpacity className="w-10 h-10 border border-gray-200 rounded-full items-center justify-center">
            <Ionicons name="calendar-outline" size={20} color="black" />
        </TouchableOpacity> */}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        
        {/* TOTAL SPENT */}
        <View className="px-6 mb-6">
            <Text className="text-5xl font-black text-gray-900 tracking-tight">$4,250</Text>
            <View className="flex-row items-center justify-between mt-1">
                <Text className="text-gray-400 font-bold tracking-widest text-xs uppercase">Total Spent</Text>
                <View className="bg-gray-50 px-3 py-1 rounded-full flex-row items-center border border-gray-100">
                    <Ionicons name="trending-up" size={14} color="black" />
                    <Text className="text-xs font-bold text-gray-900 ml-1">+12%</Text>
                </View>
            </View>
        </View>

        {/* TIMEFRAME SWITCHER */}
        <View className="px-6 mb-8">
            <View className="flex-row bg-gray-100 p-1 rounded-2xl">
                {(["Weekly", "Monthly", "Yearly"] as TabType[]).map((tab) => (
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
            <View className="h-48 flex-row items-end justify-between space-x-2">
                {currentData.map((item, index) => {
                    const heightPercent = (item.amount / item.max) * 100;
                    const isCurrent = index === currentData.length - 1;
                    
                    return (
                        <View key={index} className="flex-1 items-center space-y-2">
                            <View className="w-6 bg-gray-100 rounded-t-lg overflow-hidden justify-end h-full rounded-b-lg">
                                 <View style={{ height: `${heightPercent}%` }} className="w-full bg-black rounded-t-lg">
                                     {isCurrent && (
                                         <View className="w-1 h-1 bg-white rounded-full self-center mt-2 opacity-50" />
                                     )}
                                 </View>
                            </View>
                            <Text className={`text-[10px] font-bold ${isCurrent ? "text-gray-900" : "text-gray-400"}`}>
                                {item.label}
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>

        {/* BREAKDOWN LIST */}
        <View className="px-6">
            <Text className="text-2xl font-bold text-gray-900 mb-6">Breakdown</Text>
            <View className="space-y-6">
                {CATEGORIES_BREAKDOWN.map((cat) => (
                    <View key={cat.id}>
                        <View className="flex-row items-center justify-between mb-3">
                            <View className="flex-row items-center flex-1">
                                <View className="w-12 h-12 rounded-full bg-black items-center justify-center mr-4">
                                    <Ionicons name={cat.icon as any} size={20} color="white" />
                                </View>
                                <View>
                                    <Text className="text-lg font-bold text-gray-900">{cat.name}</Text>
                                    <Text className="text-xs text-gray-400 font-medium">{cat.subtitle}</Text>
                                </View>
                            </View>
                            <Text className="text-2xl font-bold text-gray-900">{cat.percentage}%</Text>
                        </View>
                        <View className="h-3 bg-gray-100 rounded-full w-full overflow-hidden mb-2">
                            <View style={{ width: `${cat.percentage}%` }} className="h-full bg-black rounded-full" />
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-xs text-gray-400 font-medium">${cat.spent.toFixed(2)} spent</Text>
                            <Text className="text-xs text-gray-300 font-medium">Limit: ${cat.limit}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}