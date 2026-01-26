import { Ionicons } from "@expo/vector-icons"
import { TouchableOpacity, Text } from "react-native"

export default function FilterChip ({ label, icon, isActive, onPress }: any) {
    return (
        <TouchableOpacity onPress={onPress}
            className={`flex-row items-center px-5 py-2.5 rounded-full border ${isActive ? "bg-black border-black" : "bg-white border-gray-200"}`}>
            <Ionicons name={icon} size={16} color={isActive ? "white" : "black"} />
            <Text className={`ml-2 font-bold text-xs ${isActive ? "text-white" : "text-gray-900"}`}>{label}</Text>
        </TouchableOpacity>
    )
}