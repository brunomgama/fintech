import { Timeframe } from "@/types/stats";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {selected: Timeframe; onSelect: (t: Timeframe) => void }

export const TimeframeSelector = ({ selected, onSelect }: Props) => (
  <View className="px-6 mb-8">
    <View className="flex-row bg-gray-100 p-1 rounded-2xl">
      {(["Weekly", "Monthly", "Yearly"] as Timeframe[]).map((tab) => (
        <TouchableOpacity key={tab} onPress={() => onSelect(tab)} 
          className={`flex-1 py-2 items-center rounded-xl ${selected === tab ? "bg-white shadow-sm" : ""}`}>
          <Text className={`text-xs font-bold ${selected === tab ? "text-gray-900" : "text-gray-400"}`}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);