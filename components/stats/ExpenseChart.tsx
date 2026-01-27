import { ActivityIndicator, Text, View } from "react-native";

export const ExpenseChart = ({ data, loading }: { data: any[], loading: boolean }) => {
  if (loading) return <ActivityIndicator size="large" color="black" className="h-48" />;

  const maxChartValue = Math.max(...data.map(d => d.amount), 1);

  return (
    <View className="px-6 mb-10">
      <View className="h-48 flex-row items-end justify-between space-x-2">
        {data.map((item, index) => {
          const heightPercent = (item.amount / maxChartValue) * 100;
          const isCurrent = index === data.length - 1;
          
          return (
            <View key={index} className="flex-1 items-center space-y-2">
              <View className="w-full bg-gray-100 rounded-t-lg justify-end h-full rounded-b-lg overflow-hidden">
                <View style={{ height: `${heightPercent}%` }} className="w-full bg-black rounded-t-lg min-h-[4px]" />
              </View>
              <Text className={`text-[10px] font-bold ${isCurrent ? "text-gray-900" : "text-gray-400"}`}>
                {item.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};