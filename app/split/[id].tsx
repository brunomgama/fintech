import { Balance, Expense, fetchGroupBalances, fetchGroupExpenses, getGroupById, Group } from "@/api/split";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GroupDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // Group ID
  const { user } = useAuth();
  
  const [group, setGroup] = useState<Group | null>(null);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!user || !id) return;
    try {
        const groupData = await getGroupById(id as string);
        setGroup(groupData);

        // Find "Me"
        const myMember = groupData.group_members?.find(m => m.user_id === user.id);
        
        if (myMember) {
            const bal = await fetchGroupBalances(groupData.id, myMember.id);
            setBalances(bal);
            const exp = await fetchGroupExpenses(groupData.id);
            setExpenses(exp);
        }
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { loadData(); }, [id]));

  if (loading) return <SafeAreaView className="flex-1 justify-center"><ActivityIndicator color="black" /></SafeAreaView>;
  if (!group) return <SafeAreaView><Text>Group not found</Text></SafeAreaView>;

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="px-6 py-4 flex-row justify-between items-center">
         <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center">
            <Ionicons name="arrow-back" size={24} color="black" />
         </TouchableOpacity>
         
         <Text className="text-xl font-bold">{group.name}</Text>
         
         {/* Settings Button (To Edit/Delete Group) */}
         <TouchableOpacity 
            onPress={() => router.push({ pathname: "/split/group-settings", params: { id: group.id, name: group.name } })} 
            className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center"
         >
            <Ionicons name="settings-outline" size={20} color="black" />
         </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* Net Balances Section */}
        <View className="px-6 mt-4">
            <Text className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Net Balances</Text>
            {balances.length === 0 ? (
                <View className="bg-gray-50 p-6 rounded-2xl items-center">
                    <Ionicons name="checkmark-circle-outline" size={32} color="#9CA3AF" />
                    <Text className="text-gray-400 font-bold mt-2">You are all settled up!</Text>
                </View>
            ) : (
                balances.map((item) => {
                    const isOwed = item.amount > 0;
                    return (
                        <View key={item.member_id} className="flex-row items-center justify-between bg-gray-50 p-4 rounded-2xl mb-2">
                            <View className="flex-row items-center">
                                <View className="w-10 h-10 bg-white rounded-full items-center justify-center mr-3">
                                    <Text className="font-bold text-gray-900">{item.initials}</Text>
                                </View>
                                <View>
                                    <Text className="font-bold text-gray-900">{item.name}</Text>
                                    <Text className={`text-[10px] font-bold uppercase ${isOwed ? 'text-green-600' : 'text-red-500'}`}>
                                        {isOwed ? "OWES YOU" : "YOU OWE"}
                                    </Text>
                                </View>
                            </View>
                            <Text className={`text-lg font-bold ${isOwed ? 'text-green-600' : 'text-red-500'}`}>
                                ${Math.abs(item.amount).toFixed(2)}
                            </Text>
                        </View>
                    );
                })
            )}
        </View>

        {/* Expenses List */}
        <View className="px-6 mt-8">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-gray-900">Expenses</Text>
                
                {/* Add Expense Button */}
                <TouchableOpacity 
                    onPress={() => router.push({
                        pathname: "/split/add-expense",
                        params: { groupId: group.id, members: JSON.stringify(group.group_members) }
                    })}
                    className="flex-row items-center bg-black px-3 py-1.5 rounded-full"
                >
                    <Ionicons name="add" size={16} color="white" />
                    <Text className="text-white font-bold text-xs ml-1">Add</Text>
                </TouchableOpacity>
            </View>

            {expenses.length === 0 ? (
                <Text className="text-gray-400 italic">No expenses yet.</Text>
            ) : (
                expenses.map((exp) => (
                    <TouchableOpacity 
                        key={exp.id} 
                        // Navigate to Edit Expense Page
                        onPress={() => router.push({ pathname: "/split/expense/[id]", params: { id: exp.id } })}
                        className="flex-row justify-between items-center py-4 border-b border-gray-100"
                    >
                        <View>
                            <Text className="font-bold text-gray-900 text-lg">{exp.title}</Text>
                            <Text className="text-xs text-gray-400 font-bold">Paid by {exp.payer_name}</Text>
                        </View>
                        <View className="flex-row items-center">
                            <Text className="font-bold text-gray-900 mr-2">${exp.amount.toFixed(2)}</Text>
                            <Ionicons name="chevron-forward" size={16} color="#D1D5DB" />
                        </View>
                    </TouchableOpacity>
                ))
            )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}