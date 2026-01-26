import { fetchAccounts } from "@/api/account";
import AccountCard from "@/components/accounts/AccountCard";
import AddCardButton from "@/components/accounts/AddCardButton";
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
      console.error("Error fetching accounts:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { loadAccounts(); }, []));

  const onRefresh = () => {
    setRefreshing(true);
    loadAccounts();
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-6 py-2 flex-row justify-between items-center mb-4">
        <View className="flex-row items-center">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1 mr-2">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-4xl font-bold text-gray-900">Cards</Text>
        </View>
        {/* <TouchableOpacity onPress={() => router.push("/accounts/manage")} className="bg-black w-12 h-12 rounded-full items-center justify-center shadow-lg">
            <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity> */}
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40, flexGrow: 1 }} 
        showsVerticalScrollIndicator={false} 
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        
        {loading ? (
          <ActivityIndicator size="large" color="#000" className="mt-10" />
        ) : (
          <View className="space-y-4">
            {accounts.map((card) => (
              <AccountCard key={card.id} account={card} 
                onPress={() => router.push({ pathname: "/accounts/manage", params: { id: card.id } })} />
            ))}
            {accounts.length === 0 && (
              <View className="mt-4 mb-4 items-center border-2 border-dashed border-gray-200 rounded-[1rem] p-6">
                 <Text className="text-gray-400 text-lg">No cards yet.</Text>
              </View>
            )}
            <AddCardButton onPress={() => router.push("/accounts/manage")} />
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}