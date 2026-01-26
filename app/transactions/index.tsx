import { fetchAccounts } from "@/api/account";
import { fetchTransactions } from "@/api/transactions";
import { Account } from "@/types/account";
import { Transaction } from "@/types/transaction";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const formatDateHeader = (isoString: string) => {
  const date = new Date(isoString);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function TransactionsList() {
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      const [accData, transData] = await Promise.all([
        fetchAccounts(),
        fetchTransactions(selectedAccount, search)
      ]);
      setAccounts(accData);
      setTransactions(transData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [selectedAccount, search])
  );

  // Group by Date
  const groupedTransactions = transactions.reduce((groups, t) => {
    const header = formatDateHeader(t.date);
    if (!groups[header]) groups[header] = [];
    groups[header].push(t);
    return groups;
  }, {} as Record<string, Transaction[]>);

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* HEADER */}
      <View className="px-6 py-2 mb-4">
        <View className="flex-row justify-between items-center mb-6">
            <View className="flex-row items-center space-x-2">
                <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1">
                    <Ionicons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
                <Text className="text-4xl font-bold text-gray-900 ml-2">History</Text>
            </View>
            
            {/* ADD BUTTON */}
            <TouchableOpacity onPress={() => router.push("/transactions/manage")} className="w-12 h-12 bg-black rounded-full items-center justify-center shadow-lg">
                <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
        </View>

        <View className="bg-gray-100 h-14 rounded-xl flex-row items-center px-4">
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput value={search} onChangeText={setSearch} placeholder="Search..." placeholderTextColor="#9CA3AF" className="flex-1 ml-3 text-base font-semibold text-gray-900 h-full"/>
        </View>
      </View>

      {/* ACCOUNT TABS */}
      <View className="h-12 mb-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 10 }}>
            <TouchableOpacity onPress={() => setSelectedAccount("all")} 
              className={`flex-row items-center px-5 py-2.5 rounded-full border ${selectedAccount === "all" ? "bg-black border-black" : "bg-white border-gray-200"}`}>
                <Ionicons name="albums-outline" size={16} color={selectedAccount === "all" ? "white" : "black"} />
                <Text className={`ml-2 font-bold text-xs ${selectedAccount === "all" ? "text-white" : "text-gray-900"}`}>All</Text>
            </TouchableOpacity>
            {accounts.map((acc) => (
                <TouchableOpacity key={acc.id} onPress={() => setSelectedAccount(acc.id)}
                    className={`flex-row items-center px-5 py-2.5 rounded-full border ${selectedAccount === acc.id ? "bg-black border-black" : "bg-white border-gray-200"}`}>
                    <Ionicons name="card-outline" size={16} color={selectedAccount === acc.id ? "white" : "black"} />
                    <Text className={`ml-2 font-bold text-xs ${selectedAccount === acc.id ? "text-white" : "text-gray-900"}`}>{acc.name}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
      </View>

      {/* LIST */}
      {loading ? (
        <View className="mt-20"><ActivityIndicator size="large" color="#000" /></View>
      ) : (
        <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
            {Object.keys(groupedTransactions).map((date) => (
                <View key={date} className="mb-8">
                    <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-3 ml-2">{date}</Text>
                    <View className="bg-white border border-gray-100 rounded-[32px] overflow-hidden p-2 shadow-sm">
                        {groupedTransactions[date].map((t) => (
                            <TouchableOpacity key={t.id} onPress={() => router.push({ pathname: "/transactions/manage", params: { id: t.id } })} className="flex-row items-center p-4">
                                <View className={`w-12 h-12 rounded-full ${t.category?.color || 'bg-gray-100'} items-center justify-center mr-4`}>
                                    <Ionicons name={(t.category?.icon as any) || "help"} size={20} color="black" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-gray-900 font-bold text-base">{t.title}</Text>
                                    <Text className="text-gray-400 font-semibold text-xs mt-0.5">{t.category?.name || "Uncategorized"}</Text>
                                </View>
                                <Text className={`font-bold text-base ${t.amount > 0 ? "text-green-600" : "text-gray-900"}`}>
                                    {t.amount > 0 ? "+" : ""}{t.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}