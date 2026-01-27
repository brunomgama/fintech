import { getAccountById, getNetWorth } from "@/api/account";
import AccountWidget from "@/components/accounts/AccountWidget";
import SpendingWidget from "@/components/stats/SpendingWidget";
import RecentTransactionWidget from "@/components/transactions/RecentTransactionsWidget";
import { useAuth } from "@/context/AuthContext";
import { Account } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
    const router = useRouter();

    const {user} = useAuth();

    const [loading, setLoading] = useState(true);
    const[netWorth, setNetWorth]=useState(0);
    const[referenceCard, setReferenceCard]=useState<Account|null>(null)

    const getNetWorthValue = async () => {
        if(user?.id) {
            
            // GET NET WORTH VALUE
            getNetWorth(user.id)
            .then((total) => setNetWorth(total))
            .catch((e) => console.error("Error fetching net worth value!", e))
            .finally(() => setLoading(false))

            // GET REFERENCE CARD INFO
            // TODO: Hardcoded value in which i need to allow the user to select
            // his prefered card using the settings page
            getAccountById("ac91a70a-6483-4696-8f96-a6c78bbabd94")
            .then((account) => setReferenceCard(account))
            .catch((e) => console.error("Error fetching reference card details!", e))
            .finally(() => setLoading(false))
        }
    }

    useFocusEffect(useCallback(() => { getNetWorthValue(); }, [user?.id]));



  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      <View className="px-6 py-4 flex-row justify-end items-center">
        <TouchableOpacity className="w-10 h-10 border border-gray-100 rounded-full items-center justify-center">
            <Ionicons name="notifications-outline" size={20} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View className="px-6 mt-4 mb-8">
            <Text className="text-6xl font-black text-slate-900 tracking-tighter">
                {netWorth.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>
            <View className="flex-row items-center mt-2">
                <View className="bg-green-100 px-3 py-1 rounded-full flex-row items-center mr-3">
                    <Ionicons name="arrow-up" size={12} color="#166534" />
                    <Text className="text-green-800 font-bold text-xs ml-1">+$1,203 (2.4%)</Text>
                </View>
                <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest">Total Net Worth</Text>
            </View>
        </View>

        {/* 3. QUICK ACTIONS */}
        <View className="px-6 mb-8 flex-row gap-3">
            <ActionButton icon="add" label="Add Money" dark />
            <ActionButton icon="swap-horizontal" label="Transfer" />
            <ActionButton icon="scan" label="Scan" />
        </View>

        {/* 4. BENTO GRID WIDGETS */}
        <View className="px-6 flex-row flex-wrap justify-between">
            
            {/* Widget A: SPENDING (Mini Chart) */}
            <SpendingWidget />

            {/* Widget B: Account n1 */}
            <AccountWidget referenceCard={referenceCard} />

            {/* Widget C: RECENT TRANSACTION (Wide) */}
            <RecentTransactionWidget />

            {/* Widget D: INVESTMENTS */}
            <TouchableOpacity onPress={() => router.push("/stocks")}
                className="w-[48%] bg-white border border-gray-100 rounded-[2rem] p-5 h-40 justify-between">
                <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center">
                    <Ionicons name="trending-up" size={20} color="#166534" />
                </View>
                <View>
                    <Text className="text-gray-400 font-bold text-xs uppercase">Portfolio</Text>
                    <Text className="text-xl font-black text-gray-900">+2.4%</Text>
                </View>
            </TouchableOpacity>

             {/* Widget E: SAVINGS GOAL */}
            <TouchableOpacity 
                onPress={() => router.push("/goals")}
                className="w-[48%] bg-white border border-gray-100 rounded-[32px] p-5 h-40 justify-between"
            >
                <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center">
                    <Ionicons name="gift" size={20} color="#2563EB" />
                </View>
                <View>
                    <Text className="text-gray-400 font-bold text-xs uppercase">Japan Trip</Text>
                    <View className="flex-row items-end">
                        <Text className="text-xl font-black text-gray-900">70%</Text>
                        <Text className="text-gray-400 text-xs font-bold mb-1 ml-1">Done</Text>
                    </View>
                    <View className="h-1.5 bg-gray-100 rounded-full mt-2 w-full overflow-hidden">
                        <View className="w-[70%] h-full bg-blue-500" />
                    </View>
                </View>
            </TouchableOpacity>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const ActionButton = ({ icon, label, dark }: any) => (
    <TouchableOpacity 
        className={`flex-1 flex-row items-center justify-center py-3.5 rounded-2xl ${dark ? "bg-black" : "bg-gray-50 border border-gray-100"}`}
    >
        <Ionicons name={icon} size={18} color={dark ? "white" : "black"} />
        <Text className={`font-bold ml-2 ${dark ? "text-white" : "text-gray-900"}`}>{label}</Text>
    </TouchableOpacity>
);