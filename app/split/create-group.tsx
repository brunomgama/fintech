import { createGroup } from "@/api/split";
import { InputGroup } from "@/components/InputGroup"; // Reuse your existing component
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateGroup() {
  const router = useRouter();
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [friends, setFriends] = useState<string[]>([""]); // Start with 1 empty input
  const [loading, setLoading] = useState(false);

  const addFriendInput = () => setFriends([...friends, ""]);
  
  const updateFriendName = (text: string, index: number) => {
    const newFriends = [...friends];
    newFriends[index] = text;
    setFriends(newFriends);
  };

  const onSave = async () => {
    if (!name || !user) return Alert.alert("Error", "Group name required");
    
    // Filter out empty names
    const validFriends = friends.filter(f => f.trim().length > 0);
    
    setLoading(true);
    try {
        await createGroup(user.id, name, validFriends);
        router.back();
    } catch (e: any) {
        Alert.alert("Error", e.message);
    } finally {
        setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-6 py-4 flex-row items-center justify-between">
         <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="black" />
         </TouchableOpacity>
         <Text className="text-xl font-bold">New Group</Text>
         <TouchableOpacity onPress={onSave} disabled={loading}>
            <Text className="font-bold text-lg text-blue-600">{loading ? "..." : "Save"}</Text>
         </TouchableOpacity>
      </View>

      <ScrollView className="px-6 mt-4">
         <InputGroup label="Group Name" placeholder="e.g. Trip to Vegas" value={name} onChangeText={setName} />
         
         <Text className="text-gray-500 font-bold text-xs uppercase mt-6 mb-4">Add Friends</Text>
         {friends.map((friend, index) => (
             <View key={index} className="mb-4">
                 <InputGroup 
                    label={`Friend ${index + 1}`} 
                    placeholder="Name" 
                    value={friend} 
                    onChangeText={(t) => updateFriendName(t, index)} 
                 />
             </View>
         ))}
         
         <TouchableOpacity onPress={addFriendInput} className="flex-row items-center py-2">
            <Ionicons name="add-circle" size={24} color="black" />
            <Text className="font-bold ml-2">Add another person</Text>
         </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}