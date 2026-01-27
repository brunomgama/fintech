import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";

export default function ActionButton ({ icon, label, dark }: any) {
    return(
        <TouchableOpacity className={`flex-1 flex-row items-center justify-center py-3.5 rounded-2xl ${dark ? "bg-black" : "bg-gray-50 border border-gray-100"}`}>
            <Ionicons name={icon} size={18} color={dark ? "white" : "black"} />
            <Text className={`font-bold ml-2 ${dark ? "text-white" : "text-gray-900"}`}>{label}</Text>
        </TouchableOpacity>
    )
}