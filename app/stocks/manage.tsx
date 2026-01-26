import { addToPortfolio, updatePortfolio } from "@/api/stocks";
import { InputGroup } from "@/components/InputGroup";
import { useAuth } from "@/context/AuthContext";
import { AssetType } from "@/types/stocks";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageStock() {
  const router = useRouter();
  const { user } = useAuth();
  
  const params = useLocalSearchParams();
  const isEditing = !!params.id;

  const [symbol, setSymbol] = useState("");
  const [name, setName] = useState("");
  const [shares, setShares] = useState("");
  
  const [type, setType] = useState<AssetType>('stock');
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
        setSymbol(params.symbol as string);
        setName(params.name as string);
        setShares(params.shares as string);
        
        if (params.asset_type) {
            setType(params.asset_type as AssetType);
        }
    }
  }, [isEditing]);

  const onSave = async () => {
    if (!symbol || !shares) {
        Alert.alert("Missing Info", "Please enter a symbol and share count.");
        return;
    }
    
    if (!user) {
        Alert.alert("Error", "You must be logged in.");
        return;
    }

    setLoading(true);

    try {
        if (isEditing) {
            await updatePortfolio(params.id as string, parseFloat(shares), type);
        } else {
            await addToPortfolio(user.id, symbol, name || symbol, parseFloat(shares), type);
        }

        router.dismiss(); 
        router.replace("/stocks"); 
    } catch (e: any) {
        Alert.alert("Error", e.message);
    } finally {
        setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-6 py-4 flex-row items-center">
         <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="arrow-back" size={24} color="black" />
         </TouchableOpacity>
         <Text className="text-2xl font-bold">{isEditing ? "Edit Position" : "Add Holding"}</Text>
      </View>

      <View className="px-6 mt-6 space-y-6">
         
         <View>
             <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 mb-2 tracking-wide">
                Asset Type
             </Text>
             <View className="flex-row bg-gray-100 p-1 rounded-xl">
                {(['stock', 'etf', 'crypto'] as AssetType[]).map((t) => (
                    <TouchableOpacity key={t} onPress={() => setType(t)} 
                      className={`flex-1 py-2 items-center rounded-lg ${type === t ? 'bg-white shadow-sm' : ''}`}>
                        <Text className={`font-bold capitalize ${type === t ? 'text-black' : 'text-gray-400'}`}>
                            {t}
                        </Text>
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
          value={shares} onChangeText={setShares} autoFocus={isEditing}/>
      </View>

      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={onSave} disabled={loading} className="bg-black py-4 rounded-xl items-center">
            <Text className="text-white font-bold text-lg">
                {loading ? "Saving..." : isEditing ? "Update Position" : "Add to Portfolio"}
            </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}