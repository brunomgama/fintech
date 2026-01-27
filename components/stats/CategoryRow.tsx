import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function CategoryRow ({ category }: { category: any }) {
    return(
        <View className="mb-2">
            <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center flex-1">
                    <View className={`w-12 h-12 rounded-full ${category.color || 'bg-black'} items-center justify-center mr-4`}>
                        <Ionicons name={category.icon as any || "pricetag"} size={20} color="black" />
                    </View>
                    <View>
                        <Text className="text-lg font-bold text-gray-900">{category.name}</Text>
                        <Text className="text-xs text-gray-400 font-medium">{category.count} transactions</Text>
                    </View>
                </View>
                <Text className="text-2xl font-bold text-gray-900">{category.percentage}%</Text>
            </View>
            
            <View className="h-3 bg-gray-100 rounded-full w-full overflow-hidden mb-2">
                <View style={{ width: `${category.percentage}%` }} className="h-full bg-black rounded-full" />
            </View>
            
            <Text className="text-xs text-gray-400 font-medium">
                {category.total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })} total
            </Text>
        </View>
)}