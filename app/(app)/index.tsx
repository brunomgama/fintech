import { getAccountById, getNetWorth } from "@/api/account";
import AccountWidget from "@/components/accounts/AccountWidget";
import ActionButton from "@/components/ActionButton";
import SpendingWidget from "@/components/stats/SpendingWidget";
import StockWidget from "@/components/stocks/StockWidget";
import { TrendBadge } from "@/components/stocks/TrendBadge";
import RecentTransactionWidget from "@/components/transactions/RecentTransactionsWidget";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/hooks/stocks/usePortfolio";
import { Account } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
    const router = useRouter();
    const { user } = useAuth();

    const [cashLoading, setCashLoading] = useState(true);
    const [cashBalance, setCashBalance] = useState(0);
    const [referenceCard, setReferenceCard] = useState<Account|null>(null);

    const { stats: stockStats, loading: stockLoading, refresh: refreshStocks } = usePortfolio();
    const totalChange = stockStats.todayGain;
    // OPTION A: Keep Net Worth Impact (Mathematically correct for "Total Net Worth")
    // const totalChangePercent = totalNetWorth > 0 ? (totalChange / (totalNetWorth - totalChange)) * 100 : 0;
    // OPTION B: Show Portfolio Performance (More exciting numbers, but technically applies only to the 'invested' part)
    const investedValue = stockStats.totalValue;
    const totalChangePercent = investedValue > 0 ? (totalChange / (investedValue - totalChange)) * 100 : 0;



    const totalNetWorth = cashBalance + stockStats.totalValue;
    const isLoading = cashLoading || stockLoading;

    const fetchCashData = async () => {
        if(user?.id) {
                        
            // GET NET WORTH VALUE
            getNetWorth(user.id)
                .then(setCashBalance)
                .catch(console.error)
                .finally(() => setCashLoading(false));

            // GET REFERENCE CARD INFO
            // TODO: Hardcoded value in which i need to allow the user to select
            // his prefered card using the settings page
            getAccountById("ac91a70a-6483-4696-8f96-a6c78bbabd94")
                .then(setReferenceCard)
                .catch(console.error);
        }
    }

    useFocusEffect(useCallback(() => { 
        fetchCashData(); 
        refreshStocks();
    }, [user?.id]));

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      <View className="px-6 py-4 flex-row justify-end items-center">
        <TouchableOpacity className="w-10 h-10 border border-gray-100 rounded-full items-center justify-center">
            <Ionicons name="notifications-outline" size={20} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        
        {/* HEADER: TOTAL NET WORTH */}
        <View className="px-6 mt-4 mb-8">
            <Text className="text-6xl font-black text-slate-900 tracking-tighter">
                {isLoading ? "..." : totalNetWorth.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </Text>
            
            {/* Dynamic Trend Badge */}
            <View className="flex-row items-center mt-2">
                {!isLoading && (<TrendBadge value={totalChange} percentage={totalChangePercent} currency="€" />)}
                <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest ml-3">Total Net Worth</Text>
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

            {/* Pass stock data down to the widget */}
            <StockWidget stats={stockStats} loading={stockLoading} />

             {/* Savings Goal */}
            <TouchableOpacity onPress={() => router.push("/goals")}
                className="w-[48%] bg-white border border-gray-100 rounded-[32px] p-5 h-40 justify-between">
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