import { useAuth, useUser } from "@clerk/clerk-expo";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Account() {
  const { signOut } = useAuth();
  const { user } = useUser();
  
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      {/* ScrollView has extra padding at bottom so content doesn't get hidden behind the button */}
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 150 }}>

        {/* 1. HEADER PROFILE SECTION */}
        <View className="px-8 mt-12 mb-12">
            {/* Avatar */}
            <View className="w-24 h-24 rounded-full bg-black mb-6 shadow-xl shadow-gray-200 overflow-hidden items-center justify-center">
                {user?.imageUrl ? (
                    <Image source={{ uri: user.imageUrl }} className="w-full h-full" resizeMode="cover"/>
                ) : (
                    <Text className="text-white text-3xl font-black">
                        {user?.firstName?.[0] || "U"}
                    </Text>
                )}
            </View>

            {/* Name - Big & Bold */}
            <View>
                <Text className="text-5xl font-black text-gray-900 uppercase tracking-tighter leading-tight">
                    {user?.firstName || "ALEXANDER"}
                </Text>
                <Text className="text-5xl font-black text-gray-900 uppercase tracking-tighter leading-tight">
                    {user?.lastName || "HAMILTON"}
                </Text>
            </View>
        </View>

        {/* 2. MENU LIST */}
        <View className="px-8 space-y-8 mb-12">
            <MenuItem label="Security settings" />
            <MenuItem label="Notifications" />
            <MenuItem label="Linked Accounts" />
            <MenuItem label="Get Support" />
        </View>

      </ScrollView>

      {/* 3. LOG OUT BUTTON (Fixed at Bottom) */}
      <View className="absolute bottom-10 left-8 right-8 mb-24">
           <TouchableOpacity 
              onPress={() => signOut()} 
              className="bg-black py-6 rounded-full items-center active:opacity-80 shadow-lg"
           >
               <Text className="text-white font-bold text-sm tracking-widest uppercase">Log Out</Text>
           </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

// Minimal Text-Only Menu Item
const MenuItem = ({ label }: { label: string }) => (
    <TouchableOpacity className="py-2 active:opacity-50">
        <Text className="text-xl font-bold text-gray-800 tracking-tight">{label}</Text>
    </TouchableOpacity>
);