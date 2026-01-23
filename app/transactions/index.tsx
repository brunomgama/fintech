import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 1. MOCK DATA
const CARDS = [
  { id: "all", name: "All", icon: "albums-outline" },
  { id: "1", name: "Personal", icon: "card-outline" },
  { id: "2", name: "Business", icon: "briefcase-outline" },
  { id: "3", name: "Savings", icon: "wallet-outline" },
];

const TRANSACTIONS = [
  { id: "1", cardId: "1", title: "Starbucks", category: "Coffee", amount: -4.50, date: "Today", icon: "cafe", color: "bg-orange-100", iconColor: "text-orange-600" },
  { id: "2", cardId: "2", title: "Apple Store", category: "Electronics", amount: -999.00, date: "Today", icon: "logo-apple", color: "bg-gray-100", iconColor: "text-black" },
  { id: "3", cardId: "1", title: "Uber Trip", category: "Transport", amount: -14.20, date: "Yesterday", icon: "car", color: "bg-black", iconColor: "text-white" },
  { id: "4", cardId: "3", title: "Salary Deposit", category: "Income", amount: 2500.00, date: "Yesterday", icon: "cash", color: "bg-green-100", iconColor: "text-green-600" },
  { id: "5", cardId: "2", title: "Netflix", category: "Subscription", amount: -12.99, date: "Jan 15", icon: "film", color: "bg-red-100", iconColor: "text-red-600" },
  { id: "6", cardId: "1", title: "Whole Foods", category: "Groceries", amount: -84.20, date: "Jan 15", icon: "cart", color: "bg-yellow-100", iconColor: "text-yellow-600" },
  { id: "7", cardId: "1", title: "Spotify", category: "Music", amount: -9.99, date: "Jan 14", icon: "musical-notes", color: "bg-green-100", iconColor: "text-green-600" },
];

export default function Transactions() {
  const router = useRouter();
  const [selectedCard, setSelectedCard] = useState("all");
  const [search, setSearch] = useState("");

  // 2. Filter & Sort Logic
  const filteredTransactions = TRANSACTIONS.filter((t) => {
    const matchesCard = selectedCard === "all" || t.cardId === selectedCard;
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    return matchesCard && matchesSearch;
  });

  // 3. Group by Date
  const groupedTransactions = filteredTransactions.reduce((groups, transaction) => {
    const date = transaction.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(transaction);
    return groups;
  }, {} as Record<string, typeof TRANSACTIONS>);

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
            
            <TouchableOpacity className="w-12 h-12 bg-gray-50 rounded-full items-center justify-center border border-gray-100">
                <Ionicons name="download-outline" size={24} color="black" />
            </TouchableOpacity>
        </View>

        {/* SEARCH BAR (Matching Edit Card Style) */}
        <View className="bg-gray-100 h-14 rounded-xl flex-row items-center px-4">
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput value={search} onChangeText={setSearch} placeholder="Search transactions..." placeholderTextColor="#9CA3AF" className="flex-1 ml-3 text-base font-semibold text-gray-900 h-full"/>
        </View>
      </View>

      {/* FILTER TABS */}
      <View className="h-12 mb-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 10 }}>
            {CARDS.map((card) => (
                <TouchableOpacity key={card.id} onPress={() => setSelectedCard(card.id)}
                    className={`flex-row items-center px-5 py-2.5 rounded-full border ${selectedCard === card.id ? "bg-black border-black" : "bg-white border-gray-200"}`}>
                    <Ionicons name={card.icon as any} size={16} color={selectedCard === card.id ? "white" : "black"} />
                    <Text className={`ml-2 font-bold text-xs ${
                        selectedCard === card.id ? "text-white" : "text-gray-900"
                    }`}>
                        {card.name}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
      </View>

      {/* TRANSACTION LIST */}
      <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        
        {Object.keys(groupedTransactions).length === 0 ? (
            <View className="items-center justify-center mt-20 opacity-50">
                <Ionicons name="receipt-outline" size={64} color="#9CA3AF" />
                <Text className="text-gray-400 font-bold mt-4">No transactions found</Text>
            </View>
        ) : (
            Object.keys(groupedTransactions).map((date) => (
                <View key={date} className="mb-8">
                    {/* Date Header */}
                    <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-3 ml-2">
                        {date}
                    </Text>
                    
                    {/* List Container (Swiss Card Style) */}
                    <View className="bg-white border border-gray-100 rounded-[32px] overflow-hidden p-2 shadow-sm">
                        {groupedTransactions[date].map((t) => (
                            <TouchableOpacity key={t.id} activeOpacity={0.7} className="flex-row items-center p-4">
                                {/* Icon */}
                                <View className={`w-12 h-12 rounded-full ${t.color} items-center justify-center mr-4`}>
                                    <Ionicons name={t.icon as any} size={20} className={t.iconColor} />
                                </View>

                                {/* Title & Category */}
                                <View className="flex-1">
                                    <Text className="text-gray-900 font-bold text-base">{t.title}</Text>
                                    <Text className="text-gray-400 font-semibold text-xs mt-0.5">{t.category}</Text>
                                </View>

                                {/* Amount */}
                                <Text className={`font-bold text-base ${t.amount > 0 ? "text-green-600" : "text-gray-900"}`}>
                                    {t.amount > 0 ? "+" : ""}{t.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}