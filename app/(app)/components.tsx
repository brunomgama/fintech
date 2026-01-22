import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function Components() {
  return (
    <View className="flex-1 mt-16">
        <View className="flex-row items-center justify-between px-6 pt-8 mb-6">
          <Text className="text-4xl font-bold text-gray-800">Components</Text>
          <MaterialCommunityIcons name="menu" size={32} color="#2b2b2b" />
        </View>
    </View>
  );
}