import { Transaction } from "@/types/transaction";
import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

interface TransactionItemProps {
  transaction: Transaction;
  onPress: () => void;
}

export default function TransactionItem({ transaction, onPress }: TransactionItemProps) {
  const isPositive = transaction.amount > 0;
  
  return (
    <TouchableOpacity onPress={onPress} className="flex-row items-center p-4">
      <View className={`w-12 h-12 rounded-full ${transaction.category?.color || 'bg-gray-100'} items-center justify-center mr-4`}>
        <Ionicons name={(transaction.category?.icon as any) || "help"} size={20} color="black" />
      </View>
      
      <View className="flex-1">
        <Text className="text-gray-900 font-bold text-base">{transaction.title}</Text>
        <Text className="text-gray-400 font-semibold text-xs mt-0.5">
            {transaction.category?.name || "Uncategorized"}
        </Text>
      </View>
      
      <Text className={`font-bold text-base ${isPositive ? "text-green-600" : "text-gray-900"}`}>
        {isPositive ? "+" : ""}
        {transaction.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
      </Text>
    </TouchableOpacity>
  );
}