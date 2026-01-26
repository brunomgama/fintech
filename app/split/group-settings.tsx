import { deleteGroup, updateGroup } from "@/api/split";
import { InputGroup } from "@/components/InputGroup";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GroupSettings() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = params.id as string;
  
  const [name, setName] = useState(params.name as string || "");
  const [loading, setLoading] = useState(false);

  const onSave = async () => {
    setLoading(true);
    try {
        await updateGroup(id, name);
        router.back();
    } catch (e: any) {
        Alert.alert("Error", e.message);
    } finally {
        setLoading(false);
    }
  };

  const onDelete = () => {
    Alert.alert("Delete Group", "This will delete all expenses and history permanently.", [
        { text: "Cancel", style: "cancel" },
        { 
            text: "Delete Group", 
            style: "destructive", 
            onPress: async () => {
                await deleteGroup(id);
                // Navigate back twice (to Index)
                router.dismissAll(); 
                router.replace("/split");
            } 
        }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-4">
      <View className="flex-row justify-between items-center mb-8">
         <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="black" />
         </TouchableOpacity>
         <Text className="text-xl font-bold">Group Settings</Text>
         <TouchableOpacity onPress={onSave} disabled={loading}>
            <Text className="font-bold text-lg text-blue-600">Save</Text>
         </TouchableOpacity>
      </View>

      <View className="space-y-6">
         <InputGroup label="Group Name" value={name} onChangeText={setName} />
         
         <View className="mt-10">
             <Text className="text-gray-500 font-bold text-xs uppercase mb-2">Danger Zone</Text>
             <TouchableOpacity onPress={onDelete} className="bg-red-50 p-4 rounded-xl items-center border border-red-100">
                 <Text className="text-red-600 font-bold">Delete Group</Text>
             </TouchableOpacity>
         </View>
      </View>
    </SafeAreaView>
  );
}