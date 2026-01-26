import { fetchAccounts } from "@/api/account";
import { fetchCategories } from "@/api/categories";
import { createTransaction, deleteTransaction, getTransactionById, updateTransaction } from "@/api/transactions";
import { InputGroup } from "@/components/InputGroup";
import { useAuth } from "@/context/AuthContext";
import { Account } from "@/types/account";
import { Category } from "@/types/category";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageTransaction() {
  const router = useRouter();
  const { user } = useAuth();
  const params = useLocalSearchParams<{ id?: string }>();
  const isEditing = !!params.id;

  const [loading, setLoading] = useState(false);
  
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [accountId, setAccountId] = useState<string>("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [type, setType] = useState<"income" | "expense">("expense");

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        const [accData, catData] = await Promise.all([fetchAccounts(), fetchCategories()]);
        setAccounts(accData);
        setCategories(catData);
        
        if (isEditing && params.id) {
          const t = await getTransactionById(params.id);
          setTitle(t.title);
          setAmount(Math.abs(t.amount).toString());
          setAccountId(t.account_id);
          setCategoryId(t.category_id);
          setType(t.amount >= 0 ? "income" : "expense");
        } else {
            if (accData.length > 0) setAccountId(accData[0].id);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [params.id]);

  const onSelectCategory = (cat: Category) => {
    setCategoryId(cat.id);
    if (cat.type) {
      setType(cat.type);
    }
  };

  const onSave = async () => {
    if (!title || !amount || !accountId || !categoryId) {
      Alert.alert("Missing Fields", "Please fill out all fields.");
      return;
    }

    setLoading(true);
    try {
      const finalAmount = parseFloat(amount) * (type === "expense" ? -1 : 1);

      const payload = {
        title,
        amount: finalAmount,
        account_id: accountId,
        category_id: categoryId,
        user_id: user?.id,
        date: new Date().toISOString(),
      };

      if (isEditing && params.id) {
        await updateTransaction(params.id, payload);
      } else {
        await createTransaction(payload);
      }
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };
  
  const onDelete = async () => {
      Alert.alert("Delete", "Are you sure?", [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: async () => {
            if(!params.id) return;
            await deleteTransaction(params.id);
            router.back();
        }}
      ]);
  };

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView edges={['top']} className="bg-white">
        <View className="px-6 py-2 flex-row justify-between items-center mb-2">
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-gray-900 ml-2">
                {isEditing ? "Edit" : "New"}
            </Text>
          </View>
          {isEditing && (
            <TouchableOpacity onPress={onDelete}>
              <Ionicons name="trash-outline" size={24} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}>
          
          {/* INCOME / EXPENSE SWITCHER */}
          <View className="flex-row bg-gray-100 rounded-2xl p-1 mb-8">
            {(['expense', 'income'] as const).map((t) => (
                <TouchableOpacity key={t} onPress={() => setType(t)} 
                    className={`flex-1 py-3 rounded-xl items-center ${type === t ? 'bg-white shadow-sm' : ''}`}>
                    <Text className={`font-bold capitalize ${type === t ? 'text-black' : 'text-gray-400'}`}>{t}</Text>
                </TouchableOpacity>
            ))}
          </View>

          {/* MAIN INPUTS */}
          <View className="space-y-6">
             {/* Amount - Big Input */}
             <View className="items-center mb-4">
                <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-2">Amount</Text>
                <View className="flex-row justify-center items-center">
                    <Text className={`text-4xl font-bold mr-1 ${type === 'income' ? 'text-green-600' : 'text-black'}`}>
                        {type === 'expense' ? '-' : '+'} $
                    </Text>
                    <TextInput value={amount} onChangeText={setAmount} placeholder="0.00" placeholderTextColor="#D1D5DB"
                        keyboardType="numeric" className={`text-5xl font-black h-16 leading-none ${type === 'income' ? 'text-green-600' : 'text-black'}`}
                    />
                </View>
             </View>

             <InputGroup label="Description" value={title} onChangeText={setTitle} placeholder="e.g. Starbucks" icon="create-outline"/>

             {/* Account Selector (Horizontal Scroll) */}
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

             {/* Category Selector (Grid) */}
             <View>
                 <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 mb-3 mt-4 tracking-wide">Category</Text>
                 <View className="flex-row flex-wrap gap-3">
                    {categories.map(cat => (
                        <TouchableOpacity key={cat.id} onPress={() => onSelectCategory(cat)}
                            className={`flex-row items-center px-4 py-3 rounded-xl border ${categoryId === cat.id ? 'bg-black border-black' : 'bg-white border-gray-200'}`}>
                            <View className={`w-6 h-6 rounded-full ${cat.color} items-center justify-center mr-2`}>
                                <Ionicons name={cat.icon as any} size={12} color="black" />
                            </View>
                            <Text className={`font-bold ${categoryId === cat.id ? 'text-white' : 'text-gray-900'}`}>{cat.name}</Text>
                        </TouchableOpacity>
                    ))}
                 </View>
             </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={onSave} disabled={loading} 
          className={`py-4 rounded-xl items-center shadow-lg active:opacity-90 border border-gray-900 ${loading ? 'bg-gray-100' : 'bg-white'}`}>
            <Text className="text-gray-900 font-bold text-lg">{loading ? "Saving..." : "Save Transaction"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}