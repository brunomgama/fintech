import { EnrichedStock } from "@/types/stocks";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {
  stock: EnrichedStock;
  onLongPress: () => void;
}

export const AssetRow = ({ stock, onLongPress }: Props) => {
  const router = useRouter();
  const isPositive = stock.change_percent >= 0;

  const handlePress = () => {
    router.push({
      pathname: "/stocks/[id]",
      params: { 
        id: stock.id,
        symbol: stock.symbol, 
        name: stock.name, 
        shares: stock.shares.toString(),
        asset_type: stock.asset_type, 
        price: stock.price,
        change: stock.change_percent,
        value: stock.value
      }
    });
  };

  return (
    <TouchableOpacity 
      onPress={handlePress}
      onLongPress={onLongPress} 
      activeOpacity={0.7}
      className="flex-row items-center justify-between py-4 mx-6 border-b border-gray-50"
    >
      <View className="flex-row items-center flex-1">
        <View className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center mr-3">
            <Text className="font-bold text-xs">{stock.symbol.substring(0, 2)}</Text>
        </View>
        <View>
          <Text className="text-base font-bold text-gray-900">{stock.name}</Text>
          <Text className="text-xs text-gray-400 font-bold tracking-wider">{stock.shares} shares</Text>
        </View>
      </View>

      <View className="items-end">
        <Text className="text-base font-bold text-gray-900">
          {stock.value.toLocaleString('de-DE', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
        </Text>
        <View className="flex-row items-center">
            {isPositive ? (
                <Ionicons name="caret-up" size={10} color="#16A34A" />
            ) : (
                <Ionicons name="caret-down" size={10} color="#DC2626" />
            )}
            <Text className={`text-xs font-bold ml-1 ${isPositive ? "text-green-600" : "text-red-600"}`}>
                {Math.abs(stock.change_percent).toFixed(2)}%
            </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};