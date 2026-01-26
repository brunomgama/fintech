import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";

export const MenuItemAccount = ({ label }: { label: string }) => (
  <TouchableOpacity className="py-2 active:opacity-50 flex-row justify-between items-center">
      <Text className="text-xl font-bold text-gray-800 tracking-tight">{label}</Text>
      <Ionicons name="chevron-forward" size={20} color="gray" />
  </TouchableOpacity>
);