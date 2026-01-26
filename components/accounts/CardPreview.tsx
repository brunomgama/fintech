import { ACCOUNT_THEMES } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export default function CardPreview ({ bank, last4, balance, color, onColorChange, type }: any) {
    return (
    <View className="items-center mt-6">
        <View className={`w-full aspect-[1.58] ${color} rounded-[1.5rem] p-6 shadow-sm justify-between overflow-hidden`}>
            <View className="flex-row justify-between items-start">
                <View className="w-12 h-8 bg-white/20 rounded-md" />
                <Ionicons name="logo-rss" size={24} color="white" style={{ opacity: 0.8 }} />
            </View>
            <View>
                <Text className="text-white/80 font-mono text-lg tracking-widest mb-2">
                •••• •••• •••• {last4 || "0000"}
                </Text>
                
                <View className="flex-row justify-between items-end">
                    <View>
                        <Text className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">Balance</Text>
                        <Text className="text-white font-black text-3xl">${balance || "0.00"}</Text>
                    </View>
                    <View className="items-end flex-1">
                        <Text numberOfLines={1} ellipsizeMode="tail" className="text-white font-bold text-lg mb-1 text-right w-full">
                            {bank || "Bank Name"}
                        </Text>
                        
                        <Text className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">
                            {type || "Physical"}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
        <View className="flex-row mt-6 bg-gray-50 p-2 rounded-full border border-gray-100 gap-3">
            {ACCOUNT_THEMES.map((c) => (
                <TouchableOpacity key={c} onPress={() => onColorChange(c)} 
                className={`w-8 h-8 rounded-full ${c} items-center justify-center border-2 ${color === c ? 'border-gray-900' : 'border-transparent'}`}/>
            ))}
        </View>
    </View>
    )
}