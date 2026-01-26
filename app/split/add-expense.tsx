import { addExpense } from "@/api/split";
import { InputGroup } from "@/components/InputGroup";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddExpense() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // We parse the members list passed from the previous screen
  const groupId = params.groupId as string;
  const members = params.members ? JSON.parse(params.members as string) : [];

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState<string>(members[0]?.id || ""); // Default to first person
  const [loading, setLoading] = useState(false);

  const onSave = async () => {
    if (!title || !amount || !paidBy) return Alert.alert("Missing Info");
    
    setLoading(true);
    try {
        await addExpense(groupId, title, parseFloat(amount), paidBy);
        router.back();
    } catch (e: any) {
        Alert.alert("Error", e.message);
    } finally {
        setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-6 py-4 flex-row items-center justify-between">
         <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="black" />
         </TouchableOpacity>
         <Text className="text-xl font-bold">Add Expense</Text>
         <TouchableOpacity onPress={onSave} disabled={loading}>
            <Text className="font-bold text-lg text-blue-600">{loading ? "..." : "Save"}</Text>
         </TouchableOpacity>
      </View>

      <ScrollView className="px-6 mt-4">
         <InputGroup label="Description" placeholder="e.g. Dinner" value={title} onChangeText={setTitle} />
         <View className="mt-6">
            <InputGroup label="Amount" placeholder="0.00" keyboardType="numeric" value={amount} onChangeText={setAmount} prefix="$" />
         </View>

         <Text className="text-gray-500 font-bold text-xs uppercase mt-8 mb-4">Who Paid?</Text>
         <ScrollView horizontal showsHorizontalScrollIndicator={false} className="py-2">
            {members.map((m: any) => {
                const isSelected = paidBy === m.id;
                return (
                    <TouchableOpacity 
                        key={m.id} 
                        onPress={() => setPaidBy(m.id)}
                        className={`mr-4 items-center ${isSelected ? 'opacity-100' : 'opacity-50'}`}
                    >
                        <View className={`w-14 h-14 rounded-full items-center justify-center mb-2 ${isSelected ? 'bg-black' : 'bg-gray-200'}`}>
                            <Text className={`font-bold ${isSelected ? 'text-white' : 'text-gray-900'}`}>{m.avatar_initials}</Text>
                        </View>
                        <Text className="text-xs font-bold text-gray-900">{m.name}</Text>
                    </TouchableOpacity>
                );
            })}
         </ScrollView>
         
         <View className="mt-8 bg-gray-50 p-4 rounded-xl">
             <Text className="text-center text-gray-500 font-bold">Split equally between {members.length} people</Text>
         </View>
      </ScrollView>
    </SafeAreaView>
  );
}