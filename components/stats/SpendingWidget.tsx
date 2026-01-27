import { fetchExpenses, processChartData } from "@/api/stats";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function SpendingWidget() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<{ label: string; amount: number }[]>([]);
    const [currentAmount, setCurrentAmount] = useState(0);
    const [percentageChange, setPercentageChange] = useState(0);

    useEffect(() => {
        const load = async () => {
        try {
            const expenses = await fetchExpenses();
            // 1. Get Monthly Data
            const chartData = processChartData(expenses, "Monthly");
            
            // 2. Take only the last 5 months for the mini-chart
            const last5 = chartData.slice(-5);
            setData(last5);

            // 3. Calculate Current Month Stats
            if (last5.length > 0) {
            const current = last5[last5.length - 1].amount;
            setCurrentAmount(current);

            // 4. Calculate % Change vs Previous Month
            if (last5.length > 1) {
                const prev = last5[last5.length - 2].amount;
                if (prev > 0) {
                const change = ((current - prev) / prev) * 100;
                setPercentageChange(change);
                }
            }
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
        };
        load();
    }, []);

    const maxVal = Math.max(...data.map((d) => d.amount), 1);

    // Formatting helpers
    const isPositiveChange = percentageChange > 0;
    const currentMonthLabel = data.length > 0 ? data[data.length - 1].label : "Month";

    if (loading) return <View className="w-[48%] h-48 bg-gray-50 rounded-[2rem] border border-gray-100" />;

    return (
        <TouchableOpacity onPress={() => router.push("/stats")}
        className="w-[48%] bg-gray-50 rounded-[2rem] p-5 mb-4 justify-between h-48 border border-gray-200">
            {/* Header: Icon & Badge */}
            <View className="flex-row justify-between items-start">
                <View className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm">
                <Ionicons name="stats-chart" size={20} color="black" />
                </View>
                
                {/* Percentage Badge */}
                {percentageChange !== 0 && (
                <View className={`px-2 py-1 rounded-full ${isPositiveChange ? "bg-red-100" : "bg-green-100"}`}>
                    <Text className={`text-[10px] font-bold ${isPositiveChange ? "text-red-600" : "text-green-600"}`}>
                    {isPositiveChange ? "+" : ""}
                    {percentageChange.toFixed(0)}%
                    </Text>
                </View>
                )}
            </View>

            {/* Main Content */}
            <View>
                <Text className="text-gray-400 font-bold text-xs uppercase mb-1">
                    Spent ({currentMonthLabel})
                </Text>
                <Text className="text-2xl font-black text-gray-900 mb-3" numberOfLines={1} adjustsFontSizeToFit>
                    {currentAmount.toLocaleString("de-DE", { minimumFractionDigits: 2, style: "currency", currency: "EUR" })}
                </Text>

                {/* Dynamic Mini Bar Chart */}
                <View className="flex-row items-end justify-between h-8 space-x-1">
                {data.map((item, i) => {
                    const isLast = i === data.length - 1;
                    const height = Math.max((item.amount / maxVal) * 100, 10);
                    
                    return (<View key={i} style={{ height: `${height}%` }} className={`flex-1 rounded-sm ${isLast ? "bg-black" : "bg-gray-300"}`}/>);
                })}
                </View>
            </View>
        </TouchableOpacity>
    );
}