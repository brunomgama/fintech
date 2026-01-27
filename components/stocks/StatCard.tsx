import { Text, View } from "react-native";

export default function StatCard ({ label, value }: { label: string, value: string }) {
    return (
    <View className="w-[48%] bg-gray-50 p-4 rounded-2xl mb-4">
        <Text className="text-gray-400 font-bold text-[10px] uppercase mb-1">{label}</Text>
        <Text className="text-gray-900 font-bold text-lg">{value}</Text>
    </View>
    )
}