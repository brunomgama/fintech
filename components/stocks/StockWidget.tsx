import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface StockWidgetProps {
  stats?: {
    totalValue: number;
    todayGain: number;
  };
  loading?: boolean;
}

export default function StockWidget({ stats, loading }: StockWidgetProps) {
  const router = useRouter();
  
  const totalValue = stats?.totalValue || 0;
  const todayGain = stats?.todayGain || 0;
  const isPositive = todayGain >= 0;

  const percentChange = totalValue > 0 ? (todayGain / (totalValue - todayGain)) * 100 : 0;

  if (loading) {
    return (
        <View className="w-[48%] bg-gray-50 rounded-[2rem] p-5 mb-4 h-40 border border-gray-100 justify-center items-center">
             <View className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
        </View>
    );
  }

  return (
    <TouchableOpacity 
        onPress={() => router.push("/stocks")}
        className="w-[48%] bg-white border border-gray-100 rounded-[2rem] p-5 h-40 justify-between shadow-sm"
    >
        <View className={`w-10 h-10 rounded-full items-center justify-center ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
            <Ionicons name="trending-up" size={20} color={isPositive ? "#166534" : "#DC2626"} />
        </View>

        <View>
            <Text className="text-gray-400 font-bold text-xs uppercase mb-1">Portfolio</Text>
            
            <Text className="text-xl font-black text-gray-900" numberOfLines={1} adjustsFontSizeToFit>
                {totalValue.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>

            <View className="flex-row items-center mt-1">
                <Text className={`text-xs font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? "+" : ""}
                    {percentChange.toFixed(2)}%
                </Text>
                <Text className="text-[10px] text-gray-400 font-medium ml-1">(Today)</Text>
            </View>
        </View>
    </TouchableOpacity>
  );
}