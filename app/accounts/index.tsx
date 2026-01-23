import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MOCK_CARDS = [
  { id: "1", bank: "Personal", type: "Physical", last4: "4242", balance: 2450.00, color: "bg-gray-900", textColor: "text-white" },
  { id: "2", bank: "Green", type: "Virtual", last4: "1005", balance: -450.20, color: "bg-green-100", textColor: "text-green-800" },
  { id: "3", bank: "Shopping", type: "Debit", last4: "9988", balance: 120.50, color: "bg-orange-100", textColor: "text-orange-800" },
];

export default function AccountsList() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* 1. Header Section (Consistent with other pages) */}
      <View className="px-6 py-2 flex-row justify-between items-center mb-4">
        <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-4xl font-bold text-gray-900 ml-2">Cards</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/accounts/manage")}
          className="bg-black w-12 h-12 rounded-full items-center justify-center shadow-lg">
            <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        
        {/* Optional: Summary Text */}
        <Text className="text-gray-500 font-medium mb-6 text-base">
          Manage your physical and virtual cards.
        </Text>

        {/* 2. Card List Items */}
        <View className="space-y-4">
          {MOCK_CARDS.map((card) => (
            <TouchableOpacity key={card.id} activeOpacity={0.7} onPress={() => router.push({ pathname: "/accounts/manage", params: card })}
              className="w-full bg-white border border-gray-200 rounded-[1rem] p-5 flex-row items-center justify-between mb-4">
              
              {/* Left Side: Icon & Details */}
              <View className="flex-row items-center flex-1">
                {/* Visual Mini Card */}
                <View className={`w-14 h-10 rounded-xl ${card.color} mr-4 justify-between p-1.5 shadow-sm`}>
                   <View className={`w-2 h-2 rounded-full bg-white/30`} />
                   <Text className={`text-[8px] font-bold ${card.textColor} opacity-80 self-end`}>•••• {card.last4}</Text>
                </View>

                {/* Text Info */}
                <View>
                  <Text className="text-xl font-bold text-gray-900">{card.bank}</Text>
                  <Text className="text-gray-400 font-medium text-sm">{card.type}</Text>
                </View>
              </View>

              {/* Right Side: Balance & Chevron */}
              <View className="items-end">
                <Text className="text-lg font-bold text-gray-900 mb-1">
                    ${card.balance.toFixed(2)}
                </Text>
                 <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
              </View>

            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity className="mt-4 border-2 border-dashed border-gray-200 rounded-[32px] p-6 items-center justify-center">
            <Text className="text-gray-400 font-bold">Need more</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}