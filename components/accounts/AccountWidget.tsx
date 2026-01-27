import { Account } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

interface AccountWidgetProps {
    referenceCard: Account | null;
}

export default function AccountWidget({ referenceCard }: AccountWidgetProps) {
    const router = useRouter();

    return(
        <TouchableOpacity onPress={() => router.push("/accounts")}
            className={`w-[48%] ${referenceCard?.color || 'bg-black'} rounded-[2rem] p-5 mb-4 justify-between h-48`}>
            <View className="flex-row justify-between items-start">
                <Ionicons name="card" size={24} color="white" />
                <Ionicons name="logo-rss" size={20} color="rgba(255,255,255,0.5)" />
            </View>
            <View>
                <Text className="text-white/80 font-mono text-xs mb-1">
                    •••• {referenceCard?.last_digits || "0000"}
                </Text>
                <Text className="text-2xl font-black text-white" numberOfLines={1} adjustsFontSizeToFit>
                    {referenceCard?.balance 
                        ? referenceCard.balance.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })
                        : "€0.00"
                    }
                </Text>
                <Text className="text-white/40 font-bold text-[10px] uppercase mt-1">
                    {referenceCard?.name || "No Card"}
                </Text>
            </View>
        </TouchableOpacity>
    )
}