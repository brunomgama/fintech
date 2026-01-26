import FilterChip from "@/components/transactions/FilterChip";
import TransactionItem from "@/components/transactions/TransactionItem";
import { useTransactions } from "@/hooks/transactions/useTransactions";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo } from "react";
import { ActivityIndicator, RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TransactionsList() {
  const router = useRouter();
  
  const { 
    accounts, transactions, loading, refreshing, refresh,
    search, setSearch, selectedAccount, setSelectedAccount 
  } = useTransactions();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [])
  );

  const groupedTransactions = useMemo(() => {
    return transactions.reduce((groups, t) => {
      const date = new Date(t.date);
      const header = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!groups[header]) groups[header] = [];
      groups[header].push(t);
      return groups;
    }, {} as Record<string, typeof transactions>);
  }, [transactions]);

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-6 py-2 mb-4">
        <View className="flex-row justify-between items-center mb-6">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1 flex-row items-center">
                <Ionicons name="arrow-back" size={24} color="black" />
                <Text className="text-4xl font-bold text-gray-900 ml-2">History</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/transactions/manage")} 
              className="w-12 h-12 bg-black rounded-full items-center justify-center shadow-lg">
                <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
        </View>
        <View className="bg-gray-100 h-14 rounded-xl flex-row items-center px-4">
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput value={search} onChangeText={setSearch} placeholder="Search..." 
            placeholderTextColor="#9CA3AF" className="flex-1 ml-3 text-base font-semibold text-gray-900 h-full"/>
        </View>
      </View>
      <View className="h-12 mb-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 10 }}>
            <FilterChip label="All" icon="albums-outline" isActive={selectedAccount === "all"} onPress={() => setSelectedAccount("all")} />
            {accounts.map((acc) => (
                <FilterChip key={acc.id} label={acc.name} icon="card-outline" 
                isActive={selectedAccount === acc.id} onPress={() => setSelectedAccount(acc.id)} />
            ))}
        </ScrollView>
      </View>

      {loading && !refreshing ? (
        <View className="mt-20"><ActivityIndicator size="large" color="#000" /></View>
      ) : (
        <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingBottom: 100 }} 
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
            {transactions.length === 0 && (
                <View className="items-center py-10 mt-10">
                    <Text className="text-gray-400 font-bold">No transactions found</Text>
                </View>
            )}
            {Object.keys(groupedTransactions).map((date) => (
                <View key={date} className="mb-6">
                    <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-3 ml-2">{date}</Text>
                    <View className="bg-white border border-gray-100 rounded-[32px] overflow-hidden p-2 shadow-sm">
                        {groupedTransactions[date].map((t) => (
                             <TransactionItem key={t.id} transaction={t} onPress={() => router.push({ pathname: "/transactions/manage", params: { id: t.id } })} />
                        ))}
                    </View>
                </View>
            ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}