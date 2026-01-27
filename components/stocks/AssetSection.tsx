import { EnrichedStock } from "@/types/stocks";
import { Text, View } from "react-native";
import { AssetRow } from "./AssetRow";

export default function AssetSection ({ title, items, onRemove }: { title: string, items: EnrichedStock[], onRemove: (id: string, s: string) => void }) {
    if (items.length === 0) return null;
    return (
        <View className="mb-6">
             <Text className="text-xl font-bold text-gray-900 mb-2 px-6">{title}</Text>
             {items.map(stock => (
                <AssetRow key={stock.id} stock={stock} onLongPress={() => onRemove(stock.id, stock.symbol)} />
             ))}
        </View>
    );
};