import { Ionicons } from "@expo/vector-icons";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface InputGroupProps extends TextInputProps {
  label: string;
  prefix?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export const InputGroup = ({ label, prefix, icon, className, ...props }: InputGroupProps) => {
  return (
    <View>
        <Text className="text-gray-500 font-semibold text-xs uppercase ml-1 mb-2 tracking-wide">
            {label}
        </Text>
        <View className="bg-gray-100 h-14 rounded-xl px-4 flex-row items-center overflow-hidden">
            {prefix && (<Text className="text-gray-900 text-lg font-bold mr-1">{prefix}</Text>)}
            {icon && (<Ionicons name={icon} size={20} color="#6B7280" style={{ marginRight: 10 }} className="mt-2" />)}
            <TextInput placeholderTextColor="#9CA3AF" className="flex-1 text-gray-900 text-base font-semibold h-full" 
              multiline={false} numberOfLines={1}
              {...props} 
            />
        </View>
    </View>
  );
};