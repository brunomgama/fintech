import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

interface TrendBadgeProps {
  value: number;
  percentage: number;
  currency?: string;
}

export const TrendBadge = ({ value, percentage, currency = "$" }: TrendBadgeProps) => {
  const isPositive = value >= 0;
  
  const containerClass = isPositive ? "bg-green-100" : "bg-red-100";
  const textClass = isPositive ? "text-green-800" : "text-red-800";
  const iconColor = isPositive ? "#166534" : "#991B1B";
  const iconName = isPositive ? "arrow-up" : "arrow-down";

  const displayValue = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const displayPercent = Math.abs(percentage).toFixed(2);

  return (
    <View className={`self-start flex-row items-center px-3 py-1 rounded-full ${containerClass}`}>
      <Ionicons name={iconName} size={12} color={iconColor} />
      <Text className={`ml-1 text-xs font-bold ${textClass}`}>
        {isPositive ? "+" : "-"}{currency}{displayValue} ({displayPercent}%)
      </Text>
    </View>
  );
};