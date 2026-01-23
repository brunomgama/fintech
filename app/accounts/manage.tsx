import { createAccount, deleteAccount, getAccountById, updateAccount } from "@/api/account";
import { InputGroup } from "@/components/InputGroup";
import { useAuth } from "@/context/AuthContext";
import { ACCOUNT_THEMES } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageAccount() {
  const router = useRouter();
  const { user } = useAuth();
  const params = useLocalSearchParams<{ id?: string }>();
  
  const isEditing = !!params.id;
  const [loading, setLoading] = useState(false);

  const [bank, setBank] = useState("");
  const [last4, setLast4] = useState("");
  const [balance, setBalance] = useState("");
  const [color, setColor] = useState<string>(ACCOUNT_THEMES[0]);
  const [type, setType] = useState<string>("Physical");

  useEffect(() => {
    if (isEditing && params.id) {
      setLoading(true);
      
      const loadData = async () => {
        try {
          const data = await getAccountById(params.id!);
          if (data) {
            setBank(data.name);
            setLast4(data.last_digits);
            setBalance(String(data.balance));
            setColor(data.color);
            setType(data.type || "Physical");
          }
        } catch (error) {
          console.error("Failed to load account:", error);
        } finally {
          setLoading(false);
        }
      };
      loadData();
    }
  }, [params.id, isEditing]);

  const onSave = async () => {
    if (!bank || !balance) {
      Alert.alert("Missing Info", "Please enter a bank name and balance.");
      return;
    }

    if (!user) return;
    setLoading(true);

    try {
      const accountData = {
        name: bank,
        type: type,
        balance: parseFloat(balance),
        last_digits: last4 || "0000",
        color: color,
        user_id: user.id
      };

      if (isEditing && params.id) {
        await updateAccount(params.id, accountData);
      } else {
        await createAccount(accountData);
      }

      router.back();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async () => {
    Alert.alert("Delete Card", "Are you sure? This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", 
        onPress: async () => {
          if (!params.id) return;
          setLoading(true);
          try {
            await deleteAccount(params.id);
            router.back();
          } catch (error: any) {
             Alert.alert("Error", "Failed to delete account.");
          } finally {
             setLoading(false);
          }
        }
      }
    ]);
  };

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView edges={['top']} className="bg-white">
        {/* HEADER */}
        <View className="px-6 py-2 flex-row justify-between items-center mb-2">
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => router.back()} className="rounded-full p-1 -ml-1">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-gray-900 ml-2">
                {isEditing ? "Edit Card" : "New Card"}
            </Text>
          </View>
          
          {isEditing && (
            <View className="absolute right-6">
              <TouchableOpacity onPress={onDelete} className="bg-red-400 w-12 h-12 rounded-full items-center justify-center shadow-lg">
              <Ionicons name="trash-outline" size={24} color="white" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0} className="flex-1">
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          
          {/* CARD PREVIEW */}
          <View className="items-center mt-6 mb-10">
            <View className={`w-full aspect-[1.58] ${color} rounded-[1.5rem] p-6 shadow-sm justify-between relative overflow-hidden`}>
               <View className="flex-row justify-between items-start">
                  <View className="w-12 h-8 bg-white/20 rounded-md" />
                  <Ionicons name="wifi" size={24} color="white" style={{ opacity: 0.8 }} />
               </View>

               <View>
                  <Text className="text-white/80 font-mono text-lg tracking-widest mb-2">
                    •••• •••• •••• {last4 || "0000"}
                  </Text>
                  <View className="flex-row justify-between items-end">
                      <View>
                        <Text className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">Balance</Text>
                        <Text className="text-white font-black text-3xl">${balance ? balance : "0.00"}</Text>
                      </View>
                      <Text className="text-white font-bold text-lg mb-1">{bank || "Bank Name"}</Text>
                  </View>
               </View>
            </View>

            {/* Color Switcher */}
            <View className="flex-row mt-6 bg-gray-50 p-2.5 rounded-full border border-gray-100 gap-x-3">
                {ACCOUNT_THEMES.map((c) => (
                    <TouchableOpacity key={c} onPress={() => setColor(c)} className={`w-8 h-8 rounded-full ${c} items-center justify-center`}>
                        {color === c && (
                            <View className="w-10 h-10 absolute" />
                        )}
                    </TouchableOpacity>
                ))}
            </View>
          </View>

          {/* FORM INPUTS */}
          <View className="space-y-6">
             <InputGroup label="Bank Name" value={bank} onChangeText={setBank} placeholder="e.g. Chase Sapphire" icon="business-outline"/>
             <View className="flex-row mt-4">
                <View className="flex-1 mr-2">
                    <InputGroup label="Last 4 Digits" value={last4} onChangeText={setLast4} placeholder="4242" keyboardType="number-pad" maxLength={4} icon="keypad-outline"/>
                </View>
                <View className="flex-1 ml-2">
                    <InputGroup label="Balance" value={balance} onChangeText={setBalance} placeholder="0.00" keyboardType="numeric"/>
                </View>
             </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* FLOATING SAVE BUTTON */}
      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={onSave} disabled={loading} 
        className={`py-4 rounded-xl items-center shadow-lg active:opacity-90 border border-gray-900 ${loading ? 'bg-gray-100' : 'bg-white'}`}>
            <Text className="text-gray-900 font-bold text-lg">
              {loading ? "Saving..." : "Save Card"}
            </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}