import { Text, TouchableOpacity } from "react-native";

export default function AddCardButton ({ onPress }: { onPress: () => void }) {
    return(
    <TouchableOpacity onPress={onPress} className="mt-4 border-2 border-dashed border-gray-200 rounded-[1rem] p-6 items-center justify-center">
        <Text className="text-gray-400 font-bold">Add new card</Text>
    </TouchableOpacity>
  )}