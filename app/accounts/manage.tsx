import CardPreview from "@/components/accounts/CardPreview";
import { InputGroup } from "@/components/InputGroup";
import { useAccountForm } from "@/hooks/accounts/useAccountForm";
import { CARD_TYPES } from "@/types/account";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageAccount() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEditing = !!id;

  const[isOpen, setIsOpen] = useState(false)

  const { form, setForm, loading, saveAccount, deleteCard } = useAccountForm(id);

  const handleSelect = (selectedType: string) => {
    setForm(prev => ({ ...prev, type: selectedType }))
    setIsOpen(false);
  };

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView edges={['top']} className="bg-white">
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
            <TouchableOpacity onPress={deleteCard} className="bg-red-50 w-12 h-12 rounded-full items-center justify-center">
              <Ionicons name="trash-outline" size={24} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>          
          <CardPreview bank={form.bank} last4={form.last4} balance={form.balance} color={form.color} 
            onColorChange={(c: string) => setForm(prev => ({ ...prev, color: c }))} type={form.type}/>
          <View className="space-y-6 mt-4">
            <InputGroup label="Bank Name" value={form.bank} 
              onChangeText={(t: string) => setForm(prev => ({ ...prev, bank: t }))} 
              placeholder="e.g. Chase Sapphire" icon="business-outline"/>
             
            <View className="flex-row mt-4 gap-4">
              <View className="flex-1">
                <InputGroup label="Last 4 Digits" value={form.last4} icon="keypad-outline"
                  onChangeText={(t: string) => setForm(prev => ({ ...prev, last4: t }))} 
                  placeholder="4242" keyboardType="number-pad" maxLength={4} />
              </View>
              <View className="flex-1">
                <InputGroup label="Balance" value={form.balance} 
                  onChangeText={(t: string) => {setForm(prev => ({ ...prev, balance: t.replace(/,/g, '.') }))}}
                  placeholder="0.00" keyboardType="numeric"/>
              </View>
            </View>
            
            <View className="mt-4">
              <TouchableOpacity onPress={() => setIsOpen(!isOpen)}
                className="flex-row justify-between items-center bg-gray-50 border border-gray-100 p-4 rounded-xl">
                <View className="flex-row items-center">
                  <Ionicons name="card-outline" size={20} color="gray"/>
                  <Text className="text-gray-900 font-bold ml-3 text-base">{form.type}</Text>
                </View>
                <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={20} color="gray"/>
              </TouchableOpacity>
              {isOpen && (
                <View>
                  {CARD_TYPES.map((t, index) => (
                    <TouchableOpacity key={t} onPress={() => handleSelect(t)}
                    className={`p-4 flex-row items-center justify-between ${index !== CARD_TYPES.length - 1 ? 'border-b border-gray-100' : ''}`}>
                      <Text className={`font-bold ${form.type === t ? 'text-blue-600' : 'text-gray-600'}`}>
                        {t} Card
                      </Text>
                      {form.type === t && <Ionicons name="checkmark" size={18} color="#2563EB" />}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={saveAccount} disabled={loading} 
          className={`py-4 rounded-xl items-center shadow-lg border border-gray-900 ${loading ? 'bg-gray-100' : 'bg-black'}`}>
            <Text className={`font-bold text-lg ${loading ? 'text-gray-400' : 'text-white'}`}>
              {loading ? "Saving..." : "Save Card"}
            </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}