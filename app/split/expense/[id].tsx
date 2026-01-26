import { deleteExpense, getExpenseById, updateExpense } from "@/api/split";
import { InputGroup } from "@/components/InputGroup";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditExpense() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
        getExpenseById(id as string).then(data => {
            setTitle(data.title);
            setAmount(data.amount.toString());
            setLoading(false);
        });
    }
  }, [id]);

  const onUpdate = async () => {
    setLoading(true);
    try {
        await updateExpense(id as string, title, parseFloat(amount));
        router.back();
    } catch (e: any) {
        Alert.alert("Error", e.message);
    } finally {
        setLoading(false);
    }
  };

  const onDelete = () => {
    Alert.alert("Delete Expense", "Are you sure?", [
        { text: "Cancel", style: "cancel" },
        { 
            text: "Delete", 
            style: "destructive", 
            onPress: async () => {
                await deleteExpense(id as string);
                router.back();
            } 
        }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-4">
      <View className="flex-row justify-between items-center mb-8">
         <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="black" />
         </TouchableOpacity>
         <Text className="text-xl font-bold">Edit Expense</Text>
         <TouchableOpacity onPress={onUpdate} disabled={loading}>
            <Text className="font-bold text-lg text-blue-600">Save</Text>
         </TouchableOpacity>
      </View>

      <View className="space-y-6">
         <InputGroup label="Description" value={title} onChangeText={setTitle} />
         <InputGroup label="Amount" value={amount} onChangeText={setAmount} keyboardType="numeric" prefix="$" />
         
         <TouchableOpacity onPress={onDelete} className="mt-10 bg-red-50 p-4 rounded-xl items-center">
             <Text className="text-red-600 font-bold">Delete Expense</Text>
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}