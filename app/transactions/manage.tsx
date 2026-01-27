import { InputGroup } from "@/components/InputGroup";
import { useTransactionForm } from "@/hooks/transactions/useTransactionForm";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageTransaction() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const isEditing = !!params.id;

  const [search, setSearch] = useState("");

  const {loading, accounts, categories, title, setTitle, amount, setAmount, accountId, setAccountId,
     categoryId, selectCategory, type, setType, save, remove } = useTransactionForm(params.id);

  const filteredCategories = categories.filter((cat) => {
    const matchesType = cat.type === type || cat.type === null || cat.type === undefined;
    const matchesSearch = cat.name.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  const categoryPairs = [];
  for (let i = 0; i < filteredCategories.length; i += 2) {
    categoryPairs.push(filteredCategories.slice(i, i + 2));
  }

  // Helper component to render a single category button
  const CategoryButton = ({ cat }: { cat: any }) => (
    <TouchableOpacity onPress={() => { selectCategory(cat); setSearch(""); }}
        className={`flex-row items-center px-4 py-3 rounded-xl border mb-3 ${categoryId === cat.id ? 'bg-black border-black' : 'bg-white border-gray-200'}`}>
        <View className={`w-6 h-6 rounded-full ${cat.color} items-center justify-center mr-2`}>
            <Ionicons name={cat.icon as any} size={12} color="black" />
        </View>
        <Text className={`font-bold ${categoryId === cat.id ? 'text-white' : 'text-gray-900'}`}>
            {cat.name}
        </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView edges={['top']} className="bg-white">
        {/* HEADER */}
        <View className="px-6 py-2 flex-row justify-between items-center mb-2">
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1 flex-row items-center">
              <Ionicons name="arrow-back" size={24} color="black" />
              <Text className="text-3xl font-bold text-gray-900 ml-2">{isEditing ? "Edit" : "New"}</Text>
            </TouchableOpacity>
          </View>
          {isEditing && (
            <TouchableOpacity onPress={remove} className="w-10 h-10 items-center justify-center bg-red-50 rounded-full">
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }} keyboardShouldPersistTaps="handled">
          
          {/* TYPE SWITCHER */}
          <View className="flex-row bg-gray-100 rounded-2xl p-1 mb-8">
            {(['expense', 'income'] as const).map((t) => (
              <TouchableOpacity key={t} onPress={() => setType(t)} 
                className={`flex-1 py-3 rounded-xl items-center ${type === t ? 'bg-white shadow-sm' : ''}`}>
                <Text className={`font-bold capitalize ${type === t ? 'text-black' : 'text-gray-400'}`}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="space-y-6">
            
            {/* AMOUNT */}
            <View className="items-center mb-4">
              <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-2">Amount</Text>
              <View className="flex-row justify-center items-center">
                <TextInput 
                  value={amount.replace(/,/g, '.')} onChangeText={setAmount} maxLength={9} 
                  placeholder="0.00" placeholderTextColor="#D1D5DB" keyboardType="numeric" textAlign="center" 
                  style={{ minWidth: 100, height: 75 }}
                  className={`text-5xl font-black ${type === 'income' ? 'text-green-600' : 'text-black'}`}
                />
              </View>
            </View>
            
            <InputGroup label="Description" value={title} onChangeText={setTitle} placeholder="e.g. Starbucks" icon="create-outline"/>
            
            {/* WALLETS */}
            <View>
              <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 mb-3 mt-4 tracking-wide">Wallet</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                {accounts.map(acc => (
                  <TouchableOpacity key={acc.id} onPress={() => setAccountId(acc.id)}
                    className={`mr-3 px-4 py-3 rounded-xl border ${accountId === acc.id ? 'bg-black border-black' : 'bg-white border-gray-200'}`}>
                    <Text className={`font-bold ${accountId === acc.id ? 'text-white' : 'text-gray-900'}`}>{acc.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
            
            {/* CATEGORIES - 2 ROWS */}
            <View>
              <View className="flex-row justify-between items-center mb-3 mt-4">
                <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 tracking-wide">Category</Text>
              </View>

              {/* SEARCH BAR */}
              <View className="bg-gray-50 border border-gray-200 rounded-xl flex-row items-center px-4 py-3 mb-4">
                <Ionicons name="search" size={18} color="#9CA3AF" />
                <TextInput 
                    value={search} onChangeText={setSearch} placeholder="Search categories..." placeholderTextColor="#9CA3AF"
                    className="flex-1 ml-3 font-semibold text-gray-900"
                />
                {search.length > 0 && (
                    <TouchableOpacity onPress={() => setSearch("")}>
                        <Ionicons name="close-circle" size={18} color="#9CA3AF" />
                    </TouchableOpacity>
                )}
              </View>

              {/* LIST (2 Rows) */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row" keyboardShouldPersistTaps="handled">
                {categoryPairs.map((pair, index) => (
                  <View key={index} className="mr-3">
                    <CategoryButton cat={pair[0]} />
                    {pair[1] && <CategoryButton cat={pair[1]} />}
                  </View>
                ))}
                
                {filteredCategories.length === 0 && (
                   <Text className="text-gray-400 italic ml-1 py-3">No categories found.</Text>
                )}
              </ScrollView>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={save} disabled={loading} 
          className={`py-4 rounded-xl items-center shadow-lg border border-gray-900 ${loading ? 'bg-gray-100' : 'bg-white'}`}>
          <Text className="text-gray-900 font-bold text-lg">{loading ? "Saving..." : "Save Transaction"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}