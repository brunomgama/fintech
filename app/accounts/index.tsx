import { fetchAccounts } from "@/api/account";
import { Account } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AccountsList() {
  const router = useRouter();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadAccounts = async () => {
    try {
      const data = await fetchAccounts();
      setAccounts(data);
    } catch (error) {
      console.log("Error fetching accounts:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadAccounts();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadAccounts();
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* 1. Header Section */}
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

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40, flexGrow: 1 }} showsVerticalScrollIndicator={false} 
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        
        <Text className="text-gray-500 font-medium mb-6 text-base">
          Manage your physical and virtual cards.
        </Text>

        {loading ? (
          <View className="mt-10">
            <ActivityIndicator size="large" color="#000" />
          </View>
        ) : (
          /* 2. Card List Items */
          <View className="space-y-4">
            {accounts.map((card) => (
              <TouchableOpacity key={card.id} activeOpacity={0.7} onPress={() => router.push({ pathname: "/accounts/manage", params: { id: card.id } })}
                className="w-full bg-white border border-gray-200 rounded-[1rem] p-5 flex-row items-center justify-between mb-4">
                
                {/* Left Side: Icon & Details */}
                <View className="flex-row items-center flex-1">
                  {/* Visual Mini Card */}
                  <View className={`w-14 h-10 rounded-xl ${card.color || 'bg-gray-900'} mr-4 justify-between p-1.5 shadow-sm`}>
                     <View className={`w-2 h-2 rounded-full bg-white/30`} />
                     <Text className={`text-[8px] font-bold text-white opacity-80 self-end`}>•••• {card.last_digits}</Text>
                  </View>

                  {/* Text Info */}
                  <View>
                    <Text className="text-xl font-bold text-gray-900">{card.name}</Text>
                    <Text className="text-gray-400 font-medium text-sm">Physical</Text>
                  </View>
                </View>

                {/* Right Side: Balance & Chevron */}
                <View className="items-end">
                  <Text className="text-lg font-bold text-gray-900 mb-1">
                      ${card.balance.toFixed(2)}
                  </Text>
                </View>

              </TouchableOpacity>
            ))}

            {accounts.length === 0 && !loading && (
              <View className="mt-10 items-center">
                 <Text className="text-gray-400 text-lg">No cards yet.</Text>
              </View>
            )}
          </View>
        )}

        {accounts.length !== 0 && !loading && (
          <TouchableOpacity onPress={() => router.push("/accounts/manage")} className="mt-4 border-2 border-dashed border-gray-200 rounded-[32px] p-6 items-center justify-center">
              <Text className="text-gray-400 font-bold">Add new card</Text>
          </TouchableOpacity>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}