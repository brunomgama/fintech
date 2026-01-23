import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Components() {
  const router = useRouter();
  
  // DATA CONFIGURATION
  const data = {
    accounts: { title: "Accounts", subtitle: "Manage cards", isDark: false, icon: "credit-card-outline", route: "/accounts" },
    stats: { title: "Stats", subtitle: "Your data", isDark: false, icon: "chart-bar", route: "/stats" },
    split: { title: "Split", subtitle: "Share bills easily", isDark: false, icon: "call-split", route: "/split" },
    savings: { title: "Savings", subtitle: "Track goals", isDark: false, icon: "piggy-bank-outline", route: "/goals" },
    stocks: { title: "Stocks", subtitle: "Market value", isDark: false, icon: "trending-up", route: "/stocks" },
    transactions: { title: "Transactions", subtitle: "Recent history", isDark: false, icon: "receipt", route: "/transactions" },
  };

  const moreItems = [
    { title: "Settings", subtitle: "App preferences", isDark: true, icon: "cog-outline", route: "/settings" },
    { title: "Support", subtitle: "Get help", isDark: false, icon: "help-circle-outline", route: "/support" },
  ];

  return (
    <View className="flex-1 bg-white pt-16">
      
      {/* Header */}
      <View className="px-6 mb-6">
        <Text className="text-4xl font-bold text-gray-900">Dashboard</Text>
      </View>

      <ScrollView 
        // Increased paddingBottom to 130 to clear the floating bottom tab bar
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 130 }} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* ROW 1: Accounts & Stats */}
        <View className="flex-row justify-between mb-4">
          <Card item={data.accounts} style="w-[48%] aspect-square" />
          <Card item={data.stats} style="w-[48%] aspect-square" />
        </View>

        {/* ROW 2: Tall Split (Left) & Column (Right) */}
        <View className="flex-row justify-between mb-4 h-96">
          <Card item={data.split} style="w-[48%] h-full" />
          <View className="w-[48%] h-full justify-between">
            <Card item={data.savings} style="w-full h-[48%]" />
            <Card item={data.stocks} style="w-full h-[48%]" />
          </View>
        </View>

        {/* ROW 3: Wide Transactions */}
        {/* Changed h-32 to h-40 for better internal spacing */}
        {/* Changed mb-4 to mb-8 to fix the margin bottom issue relative to 'More' section */}
        <Card item={data.transactions} style="w-full h-40 mb-8" />


        {/* --- DYNAMIC SECTION --- */}
        {moreItems.length > 0 && (
           <View>
             <Text className="text-xl font-bold text-gray-900 mb-4">More</Text>
             <View className="flex-row flex-wrap justify-between">
                {moreItems.map((item, index) => (
                  <Card key={index} item={item} style="w-[48%] aspect-square mb-4" />
                ))}
             </View>
           </View>
        )}

      </ScrollView>
    </View>
  );
}

// ---------------------------------------------------------
// REUSABLE CARD COMPONENT
// ---------------------------------------------------------
const Card = ({ item, style }: { item: any, style?: string }) => {
  const router = useRouter();

  const containerStyle = item.isDark 
    ? "bg-gray-900 border-gray-900" 
    : "bg-white border-gray-900"; // Lightened the border slightly for cleaner look
    
  const textTitleStyle = item.isDark ? "text-white" : "text-gray-900";
  const textSubStyle = item.isDark ? "text-gray-400" : "text-gray-500";
  
  const iconContainerStyle = item.isDark ? "bg-gray-800" : "bg-white border border-gray-700";
  const iconColor = item.isDark ? "white" : "black";

  return (
    <TouchableOpacity 
      onPress={() => item.route && router.push(item.route)} 
      activeOpacity={0.7} 
      className={`rounded-[32px] p-6 justify-between border ${containerStyle} ${style}`}
    >
      <View className="flex-row justify-end">
        <View className={`w-12 h-12 rounded-full items-center justify-center ${iconContainerStyle}`}>
          <MaterialCommunityIcons name={item.icon as any} size={24} color={iconColor} />
        </View>
      </View>

      <View>
        <Text className={`text-2xl font-bold mb-1 ${textTitleStyle}`}>
          {item.title}
        </Text>
        <Text className={`text-sm font-medium ${textSubStyle}`}>
          {item.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
};