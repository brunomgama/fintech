import { Account } from "@/types/account";
import { Text, TouchableOpacity, View } from "react-native";

export default function AccountCard({ account, onPress }: { account: Account, onPress: () => void }) {
    return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress}
      className="w-full bg-white border border-gray-200 rounded-[1rem] p-5 flex-row items-center justify-between mb-4">
      <View className="flex-row items-center flex-1">
        {/* Card Visual Icon */}
        <View className={`w-14 h-10 rounded-lg ${account.color || 'bg-gray-900'} mr-4 justify-between p-1.5 shadow-sm`}>
            <View className="w-2 h-2 rounded-full bg-white/30" />
            <Text className="text-[0.5rem] font-bold text-white opacity-80 self-end">••• {account.last_digits}</Text>
        </View>
        
        {/* Details */}
        <View>
          <Text className="text-xl font-bold text-gray-900">{account.name}</Text>
          <Text className="text-gray-400 font-medium text-sm">{account.type}</Text>
        </View>
      </View>
  
      {/* Balance */}
      <View className="items-end">
        <Text className="text-lg font-bold text-gray-900 mb-1">
            {account.balance.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
        </Text>
      </View>
    </TouchableOpacity>
)}