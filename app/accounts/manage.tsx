import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 1. Strict Theme Types
const THEMES = [
  "bg-gray-900",
  "bg-blue-500",
  "bg-orange-400",
  "bg-green-500",
  "bg-purple-400",
] as const;

type ThemeColor = typeof THEMES[number];

interface InputGroupProps extends TextInputProps {
  label: string;
  prefix?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export default function ManageAccount() {
  const router = useRouter();
  const params = useLocalSearchParams<{ 
    id?: string; 
    bank?: string; 
    last4?: string; 
    balance?: string; 
    color?: string 
  }>();
  
  const isEditing = !!params.id;

  const [bank, setBank] = useState(params.bank || "");
  const [last4, setLast4] = useState(params.last4 || "");
  const [balance, setBalance] = useState(params.balance || "");
  const [color, setColor] = useState<string>(params.color || THEMES[0]);

  const onSave = () => {
    Alert.alert("Saved", "Your card has been updated.", [{ text: "OK", onPress: () => router.back() }]);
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
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0} className="flex-1">
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          
          {/* CARD PREVIEW */}
          <View className="items-center mt-6 mb-10">
            <View className={`w-full aspect-[1.58] ${color} rounded-[24px] p-6 shadow-sm justify-between relative overflow-hidden`}>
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
                {THEMES.map((c) => (
                    <TouchableOpacity
                        key={c}
                        onPress={() => setColor(c)}
                        className={`w-8 h-8 rounded-full ${c} items-center justify-center`}
                    >
                        {color === c && (
                            <View className="w-10 h-10 absolute" />
                        )}
                    </TouchableOpacity>
                ))}
            </View>
          </View>

          {/* FORM INPUTS - Updated to "Native" Style */}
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
        <TouchableOpacity onPress={onSave} className="bg-white py-4 rounded-xl items-center shadow-lg active:opacity-90 border border-gray-900">
            <Text className="text-gray-900 font-bold text-lg">Save Card</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const InputGroup = ({ label, prefix, icon, className, ...props }: InputGroupProps) => (
    <View>
        <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 mb-2 tracking-wide">{label}</Text>
        <View className="bg-gray-100 h-14 rounded-xl px-4 flex-row items-center">
            
            {prefix && <Text className="text-gray-900 text-lg font-bold mr-1">{prefix}</Text>}
            
            {icon && <Ionicons name={icon} size={20} color="#6B7280" style={{ marginRight: 10 }} className="mt-2" />}

            <TextInput placeholderTextColor="#9CA3AF"className="flex-1 text-gray-900 text-base font-semibold h-full" {...props} />
        </View>
    </View>
);