import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// MOCK DATA
const GROUPS = [
  { id: "1", name: "Trip to Paris", owe: "Owed $340", status: "ACTIVE", icon: "airplane", members: ["JM", "AS", "+3"], color: "bg-black", textColor: "text-white" },
  { id: "2", name: "Roommates", owe: "You owe $50", status: "PENDING", icon: "home", members: ["ME", "JD"], color: "bg-white", textColor: "text-black" },
];

const MEMBERS = [
  { id: "0", name: "YOU", initial: "ME", isUser: true },
  { id: "1", name: "Julia", initial: "JM" },
  { id: "2", name: "Alex", initial: "AS" },
  { id: "3", name: "Mark", initial: "MP" },
];

const OWES_LIST = [
  { id: "1", name: "Julia M.", action: "OWES YOU", amount: "$125.00", initial: "JM" },
  { id: "2", name: "Alex S.", action: "OWES YOU", amount: "$85.50", initial: "AS" },
  { id: "3", name: "Mark P.", action: "YOU OWE", amount: "$32.00", initial: "MP", isNegative: true },
];

export default function Split() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* 1. Header Section */}
      <View className="px-6 py-2 flex-row justify-between items-center mb-6">
        <View className="flex-row items-center">
            {/* User Avatar Placeholder */}
            <TouchableOpacity onPress={() => router.back()} className="mr-4">
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <View>
                <Text className="text-4xl font-bold text-gray-900">Split Expense</Text>
            </View>
        </View>
        <View className="absolute right-6">
          <TouchableOpacity className="bg-black w-12 h-12 rounded-full items-center justify-center shadow-lg">
              <Ionicons name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        
        {/* 2. "Your Groups" Section */}
        <View className="px-6 mb-8">
            <View className="flex-row justify-between items-end mb-4">
                <View>
                    <Text className="text-4xl font-black text-gray-900 tracking-tight leading-none">Your</Text>
                    <Text className="text-4xl font-black text-gray-900 tracking-tight leading-none">Groups</Text>
                </View>
                <TouchableOpacity className="w-10 h-10 border border-gray-200 rounded-full items-center justify-center mb-1">
                    <Ionicons name="add" size={24} color="black" />
                </TouchableOpacity>
            </View>

            {/* Horizontal Group Cards */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
                {GROUPS.map((group) => (
                    <TouchableOpacity 
                        key={group.id}
                        className={`w-72 h-48 ${group.color} rounded-[32px] p-6 justify-between mr-4 ${group.color === 'bg-white' ? 'border border-gray-100' : ''}`}
                    >
                        {/* Top Row */}
                        <View className="flex-row justify-between items-start">
                            <View className="w-12 h-12 bg-gray-800/20 rounded-full items-center justify-center">
                                <Ionicons name={group.icon as any} size={24} color={group.textColor === 'text-white' ? 'white' : 'black'} />
                            </View>
                            <View className="bg-white px-3 py-1 rounded-full">
                                <Text className="text-[10px] font-bold text-black uppercase">{group.status}</Text>
                            </View>
                        </View>

                        {/* Bottom Row */}
                        <View>
                            <Text className={`text-2xl font-bold ${group.textColor} mb-3`}>{group.name}</Text>
                            <View className="flex-row justify-between items-center">
                                {/* Overlapping Avatars */}
                                <View className="flex-row">
                                    {group.members.map((m, i) => (
                                        <View key={i} className={`w-8 h-8 rounded-full bg-gray-400 border-2 ${group.color === 'bg-black' ? 'border-black' : 'border-white'} items-center justify-center -ml-2 first:ml-0`}>
                                            <Text className="text-[10px] font-bold text-white">{m}</Text>
                                        </View>
                                    ))}
                                </View>
                                <Text className={`font-bold ${group.textColor}`}>{group.owe}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>

        {/* 3. Detailed Group View (Trip to Paris) */}
        <View className="px-6 mb-6">
             <View className="flex-row justify-between items-center mb-6">
                <View className="flex-row items-center space-x-2">
                    <Ionicons name="airplane" size={24} color="black" />
                    <Text className="text-2xl font-bold text-gray-900 ml-2">Trip to Paris</Text>
                </View>
                <Ionicons name="settings-outline" size={24} color="#9CA3AF" />
             </View>

             {/* Member Circles */}
             <View className="flex-row justify-between mb-8">
                {MEMBERS.map((member) => (
                    <View key={member.id} className="items-center">
                        <View className={`w-16 h-16 rounded-full items-center justify-center mb-2 ${member.isUser ? 'bg-orange-200 border-2 border-black' : 'bg-gray-50'}`}>
                             {member.isUser ? (
                                <Ionicons name="person" size={24} color="#C2410C" />
                             ) : (
                                <Text className="text-lg font-bold text-gray-900">{member.initial}</Text>
                             )}
                        </View>
                        <Text className={`text-xs font-bold ${member.isUser ? 'text-black' : 'text-gray-400'}`}>{member.name}</Text>
                    </View>
                ))}
                {/* Add Member Button */}
                 <TouchableOpacity className="items-center">
                    <View className="w-16 h-16 rounded-full border border-dashed border-gray-300 items-center justify-center mb-2">
                         <Ionicons name="add" size={24} color="#9CA3AF" />
                    </View>
                    <Text className="text-xs font-bold text-gray-400">Add</Text>
                 </TouchableOpacity>
             </View>

             {/* 4. Who Owes Who List */}
             <Text className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Who Owes Who</Text>
             
             <View className="space-y-3">
                 {OWES_LIST.map((item) => (
                     <View key={item.id} className="flex-row items-center justify-between bg-gray-50 p-4 rounded-[24px]">
                         {/* Left: Avatar & Name */}
                         <View className="flex-row items-center">
                             <View className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm mr-4">
                                 <Text className="font-bold text-gray-900">{item.initial}</Text>
                             </View>
                             <View>
                                 <Text className="text-lg font-bold text-gray-900">{item.name}</Text>
                                 <Text className="text-[10px] font-bold text-gray-400 uppercase">{item.action}</Text>
                             </View>
                         </View>
                         
                         {/* Right: Amount */}
                         <Text className="text-xl font-bold text-gray-900">{item.amount}</Text>
                     </View>
                 ))}
             </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}