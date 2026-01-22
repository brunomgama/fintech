import { useAuth, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Account() {
  const { signOut } = useAuth();
  const { user, isLoaded } = useUser();
  
  return (
    <SafeAreaView className="flex-1" edges={['top']}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 5 }}>

      <View className="bg-white mx-4 rounded-3xl p-6 mb-4 shadow-sm">
          <View className="items-center mb-6">
            {user?.imageUrl ? (
              <Image source={{ uri: user.imageUrl }} className="w-24 h-24 rounded-full mb-4"/>
            ) : (
              <View className="w-24 h-24 rounded-full bg-blue-600 items-center justify-center mb-4">
                <Text className="text-white text-3xl font-bold">
                  {user?.firstName?.[0] || user?.emailAddresses[0]?.emailAddress[0].toUpperCase()}
                </Text>
              </View>
            )}
            <Text className="text-2xl font-bold text-gray-900 mb-1">
              {user?.firstName && user?.lastName ? `${user.fullName}` : user?.username || "User"}
            </Text>
            <Text className="text-base text-gray-600 mb-2">
              {user?.primaryEmailAddress?.emailAddress}
            </Text>
          </View>

          {/* Profile Details */}
          <View className="space-y-4">
            {/* Name */}
            {user?.fullName && (
              <View className="flex-row items-center py-3 border-b border-gray-100">
                <Ionicons name="person-outline" size={20} color="#6B7280" />
                <View className="ml-3 flex-1">
                  <Text className="text-sm text-gray-500">Name</Text>
                  <Text className="text-base text-gray-900 font-medium">{user.fullName}</Text>
                </View>
              </View>
            )}

            {/* Username */}
            {user?.username && (
              <View className="flex-row items-center py-3 border-b border-gray-100">
                <Ionicons name="at-outline" size={20} color="#6B7280" />
                <View className="ml-3 flex-1">
                  <Text className="text-sm text-gray-500">Username</Text>
                  <Text className="text-base text-gray-900 font-medium">@{user.username}</Text>
                </View>
              </View>
            )}

            {/* Email */}
            <View className="flex-row items-center py-3">
              <Ionicons name="mail-outline" size={20} color="#6B7280" />
              <View className="ml-3 flex-1">
                <Text className="text-sm text-gray-500">Email</Text>
                <Text className="text-base text-gray-900 font-medium">
                  {user?.primaryEmailAddress?.emailAddress}
                </Text>
              </View>
              {user?.primaryEmailAddress?.verification?.status === "verified" && (
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              )}
            </View>
          </View>
        </View>

        <View className="px-4 mb-2">
          <TouchableOpacity onPress={() => signOut()} className="border border-red-500 rounded-2xl p-4" activeOpacity={0.8}>
            <View className="flex-row items-center justify-center">
              <Ionicons name="log-out-outline" size={20} color="red" />
              <Text className="text-red-500 font-semibold text-lg ml-2">
                Sign Out
              </Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
