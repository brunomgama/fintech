import { useTransactionTicker } from "@/hooks/landing/useTransactionTicker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  FadeInLeft,
  FadeInRight,
  FadeOutLeft,
  FadeOutRight,
  runOnJS
} from "react-native-reanimated";

export default function RecentTransactionWidget() {
  const router = useRouter();

  const { 
    loading, transactions, currentItem, formattedDate,
    direction, hasNext, hasPrev, showNext, showPrev 
  } = useTransactionTicker(10);

  const pan = Gesture.Pan().onEnd((e) => {
    if (e.translationX < -30) {
      runOnJS(showNext)();
    } else if (e.translationX > 30) {
      runOnJS(showPrev)();
    } else {
      runOnJS(() => router.push("/transactions"))();
    }
  });

  if (loading) return <View className="h-24 bg-gray-50 rounded-[2rem] mb-4" />;
  if (transactions.length === 0) return null;

  const isPositive = currentItem.amount > 0;

  const entering = direction > 0 ? FadeInRight.duration(300) : FadeInLeft.duration(300);
  const exiting = direction > 0 ? FadeOutLeft.duration(300) : FadeOutRight.duration(300);

  return (
    <GestureDetector gesture={pan}>
      <View className="w-full bg-white border border-gray-200 rounded-[2rem] p-2 mb-4 h-24 justify-center relative">
        {/* <View className="absolute left-2 z-10 h-full justify-center">
            {hasPrev && <Ionicons name="chevron-back" size={20} color="#E5E7EB" />}
        </View> */}
        <View className="overflow-hidden h-full justify-center px-2 mr-2">
            <Animated.View key={currentItem.id} entering={entering} exiting={exiting}
                className="flex-row items-center justify-between w-full">
                <View className="flex-row items-center">
                    <View className={`w-12 h-12 ${currentItem.category?.color || 'bg-gray-100'} rounded-full items-center justify-center mr-4`}>
                        <Ionicons name={(currentItem.category?.icon as any) || "receipt"} size={20} color="black" />
                    </View>
                    <View>
                        <Text className="text-gray-900 font-bold text-lg">{currentItem.title}</Text>
                        <Text className="text-gray-400 text-xs font-bold uppercase">{formattedDate}</Text>
                    </View>
                </View>

                <Text className={`text-xl font-bold ${isPositive ? "text-green-600" : "text-gray-900"}`}>
                    {isPositive ? "+" : ""}
                    {currentItem.amount.toLocaleString("de-DE", { minimumFractionDigits: 2, style: "currency", currency: "EUR" })}
                </Text>
            </Animated.View>
        </View>
        {/* <View className="absolute right-2 z-10 h-full justify-center">
            {hasNext && <Ionicons name="chevron-forward" size={20} color="#E5E7EB" />}
        </View> */}
      </View>
    </GestureDetector>
  );
}