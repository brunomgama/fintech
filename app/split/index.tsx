import { fetchGroupBalances, fetchGroups, Group } from "@/api/split";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SplitIndex() {
  const router = useRouter();
  const { user } = useAuth();
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [balances, setBalances] = useState<Record<string, number>>({}); // Map groupId -> myBalance

  const loadData = async () => {
    if (!user) return;
    try {
        const data = await fetchGroups(user.id);
        setGroups(data);

        // Calculate "My Balance" for each group to show on the card
        const balMap: Record<string, number> = {};
        for (const g of data) {
            const myMember = g.group_members?.find(m => m.user_id === user.id);
            if (myMember) {
                // We fetch the full breakdown, then sum it up to get "My Net Total"
                const b = await fetchGroupBalances(g.id, myMember.id);
                // If amount is positive, they owe me. If negative, I owe them.
                const net = b.reduce((sum, item) => sum + item.amount, 0);
                balMap[g.id] = net;
            }
        }
        setBalances(balMap);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { loadData(); }, [user]));

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="px-6 py-4 flex-row justify-between items-center">
        <View className="flex-row items-center">
             <TouchableOpacity onPress={() => router.back()} className="mr-4">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-gray-900">Split</Text>
        </View>
        <TouchableOpacity onPress={() => router.push("/split/create-group")} className="bg-black w-10 h-10 rounded-full items-center justify-center shadow-lg">
             <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} refreshControl={<RefreshControl refreshing={loading} onRefresh={loadData} />}>
        <View className="px-6 mt-4">
            <Text className="text-gray-500 font-bold text-xs uppercase mb-4">Your Groups</Text>
            
            {groups.length === 0 && !loading && (
                <Text className="text-gray-400">No groups found. Create one!</Text>
            )}

            {groups.map((group) => {
                const myBalance = balances[group.id] || 0;
                const isPositive = myBalance >= 0;

                return (
                    <TouchableOpacity 
                        key={group.id}
                        onPress={() => router.push(`/split/${group.id}`)}
                        className="bg-gray-50 p-5 rounded-3xl mb-4 border border-gray-100 flex-row justify-between items-center"
                    >
                        {/* Left Info */}
                        <View className="flex-1">
                            <View className="flex-row items-center mb-2">
                                <Ionicons name="people" size={18} color="black" />
                                <Text className="font-bold text-lg ml-2">{group.name}</Text>
                            </View>
                            <Text className="text-gray-400 text-xs font-bold">
                                {group.group_members?.length} members
                            </Text>
                        </View>

                        {/* Right Balance */}
                        <View className="items-end">
                            <Text className="text-xs font-bold text-gray-400 uppercase mb-1">My Balance</Text>
                            <View className={`px-3 py-1 rounded-full ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
                                <Text className={`font-bold ${isPositive ? 'text-green-700' : 'text-red-700'}`}>
                                    {isPositive ? '+' : ''}${Math.abs(myBalance).toFixed(2)}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}