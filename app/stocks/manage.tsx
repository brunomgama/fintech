import { InputGroup } from "@/components/InputGroup";
import { useStockForm } from "@/hooks/stocks/useStockForm";
import { AssetType } from "@/types/stocks";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageStock() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { symbol, setSymbol, name, setName, shares, setShares, type, setType, loading, isEditing, save } = useStockForm(params);

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* HEADER */}
      <View className="px-6 py-4 flex-row items-center">
         <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="arrow-back" size={24} color="black" />
         </TouchableOpacity>
         <Text className="text-2xl font-bold">{isEditing ? "Edit Position" : "Add Holding"}</Text>
      </View>

      {/* FORM */}
      <View className="px-6 mt-6 space-y-6">
         
         {/* TYPE SELECTOR */}
         <View>
             <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 mb-2 tracking-wide">Asset Type</Text>
             <View className="flex-row bg-gray-100 p-1 rounded-xl">
                {(['stock', 'etf', 'crypto'] as AssetType[]).map((t) => (
                    <TouchableOpacity key={t} onPress={() => setType(t)} 
                      className={`flex-1 py-2 items-center rounded-lg ${type === t ? 'bg-white shadow-sm' : ''}`}>
                        <Text className={`font-bold capitalize ${type === t ? 'text-black' : 'text-gray-400'}`}>{t}</Text>
                    </TouchableOpacity>
                ))}
             </View>
         </View>

         <View className={isEditing ? "opacity-50" : ""}>
             <InputGroup label="Ticker Symbol" placeholder="e.g. AAPL" autoCapitalize="characters"
                value={symbol} onChangeText={setSymbol} editable={!isEditing} />
         </View>

         <View className={isEditing ? "opacity-50" : ""}>
             <InputGroup label="Company Name" placeholder="e.g. Apple Inc" 
                value={name} onChangeText={setName} editable={!isEditing} />
         </View>

         <InputGroup label="Shares Owned" placeholder="0" keyboardType="numeric" 
          value={shares} onChangeText={setShares} autoFocus={isEditing} />
      </View>

      {/* FOOTER */}
      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={save} disabled={loading} className={`py-4 rounded-xl items-center ${loading ? 'bg-gray-200' : 'bg-black'}`}>
            <Text className={`font-bold text-lg ${loading ? 'text-gray-500' : 'text-white'}`}>
                {loading ? "Saving..." : isEditing ? "Update Position" : "Add to Portfolio"}
            </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}