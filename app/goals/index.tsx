import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// MOCK DATA
const SAVINGS_GOALS = [
  { 
    id: "1", 
    title: "Emergency Fund", 
    current: 5000, 
    target: 10000, 
    status: "active",
    color: "#0F172A" // Dark Slate
  },
  { 
    id: "2", 
    title: "Japan Trip", 
    current: 2100, 
    target: 3000, 
    status: "active",
    color: "#3B82F6" // Blue
  },
  { 
    id: "3", 
    title: "New Mac", 
    current: 100, 
    target: 2500, 
    status: "active",
    color: "#0F172A"
  },
  { 
    id: "4", 
    title: "New Home", 
    current: 5250, 
    target: 120000, 
    status: "active",
    color: "#0F172A"
  },
  { 
    id: "5", 
    title: "Mom's Gift", 
    current: 200, 
    target: 200, 
    status: "completed",
    color: "#10B981" // Green
  },
];

export default function Goals() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* 1. HEADER */}
      <View className="px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center space-x-2">
            {/* Added TouchableOpacity and router.back() here */}
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-4xl font-bold text-gray-900 ml-2">Savings</Text>
        </View>

        <View className="absolute right-6">
          <TouchableOpacity className="bg-black w-12 h-12 rounded-full items-center justify-center shadow-lg">
              <Ionicons name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        
        {/* 2. HERO SECTION */}
        <View className="items-center mt-6 mb-10">
            <Text className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total Saved</Text>
            <Text className="text-6xl font-black text-slate-900 tracking-tighter">$12,450</Text>
            
            <View className="bg-green-50 px-4 py-1.5 rounded-full mt-4 flex-row items-center border border-green-100">
                <View className="w-2 h-2 rounded-full bg-green-500 mr-2" />
                <Text className="text-green-700 font-bold text-xs">+12% this month</Text>
            </View>
        </View>

        {/* 3. GOALS LIST */}
        <View className="px-6 space-y-4">
            {SAVINGS_GOALS.map((goal) => {
                const percentage = Math.min(Math.round((goal.current / goal.target) * 100), 100);
                const isCompleted = goal.status === "completed";
                const chartColor = isCompleted ? "white" : goal.color.replace('#', '');
                const trackColor = "E2E8F0";
                const chartUrl = `https://quickchart.io/chart?c={type:'doughnut',data:{datasets:[{data:[${percentage},${100-percentage}],backgroundColor:['${chartColor}','${trackColor}'],borderWidth:0}]},options:{cutoutPercentage:85,rotation:-1.57,circumference:6.28,tooltips:{enabled:false}}}`;

                return (
                    <TouchableOpacity key={goal.id} activeOpacity={0.9} className={`w-full mb-4 p-6 rounded-[24px] border border-gray-100 flex-row justify-between items-center shadow-sm ${isCompleted ? "bg-slate-900 border-slate-900" : "bg-white"}`}>
                        {/* Left Info */}
                        <View>
                            <Text className={`text-lg font-bold mb-1 ${isCompleted ? "text-white" : "text-slate-900"}`}>
                                {goal.title}
                            </Text>
                            <Text className={`text-sm font-medium ${isCompleted ? "text-slate-400" : "text-gray-400"}`}>
                                ${goal.current.toLocaleString()} <Text className="opacity-60">/ ${goal.target.toLocaleString()}</Text>
                            </Text>
                        </View>

                        {/* Right Indicator */}
                        <View className="w-14 h-14 justify-center items-center relative">
                             {isCompleted ? (
                                 <View className="w-12 h-12 bg-white rounded-full items-center justify-center">
                                     <Ionicons name="checkmark" size={24} color="black" />
                                 </View>
                             ) : (
                                 <>
                                    {/* The Donut Chart Image */}
                                    <Image source={{ uri: chartUrl }} className="w-14 h-14 absolute"/>
                                    {/* The Percentage Text inside */}
                                    <Text className="text-[10px] font-bold text-slate-900">
                                        {percentage}%
                                    </Text>
                                 </>
                             )}
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}