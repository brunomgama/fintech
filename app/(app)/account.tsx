import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Profile {
  first_name: string;
  last_name: string;
  image_url: string;
}

export default function Account() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  
  const meta = user?.user_metadata;
  const [profile, setProfile] = useState<Profile>({
    first_name: meta?.firstName || "",
    last_name: meta?.lastName || "",
    image_url: meta?.avatarUrl || "",
  });

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('first_name, last_name, image_url')
          .eq('id', user.id)
          .single();

        if (error) {
           console.warn("Error fetching profile:", error);
        } else if (data) {
           setProfile({
             first_name: data.first_name || meta?.firstName || "",
             last_name: data.last_name || meta?.lastName || "",
             image_url: data.image_url || meta?.avatarUrl || "",
           });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const getDisplayName = () => {
    if (profile.first_name) return profile.first_name;
    return user?.email?.split('@')[0].toUpperCase() || "USER";
  };

  const getInitials = () => {
    const name = getDisplayName();
    return name ? name[0].toUpperCase() : "U";
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 150 }}>

        {/* 1. HEADER PROFILE SECTION */}
        <View className="px-8 mt-12 mb-12">
            {/* Avatar */}
            <View className="w-24 h-24 rounded-full bg-black mb-6 shadow-xl shadow-gray-200 overflow-hidden items-center justify-center">
                {profile.image_url ? (
                    <Image source={{ uri: profile.image_url }} className="w-full h-full" resizeMode="cover"/>
                ) : (
                    <Text className="text-white text-3xl font-black">
                        {getInitials()}
                    </Text>
                )}
            </View>

            {/* Name - Big & Bold */}
            <View>
                <Text className="text-5xl font-black text-gray-900 uppercase tracking-tighter leading-tight">
                    {getDisplayName()}
                </Text>
                {profile.last_name ? (
                  <Text className="text-5xl font-black text-gray-900 uppercase tracking-tighter leading-tight">
                      {profile.last_name}
                  </Text>
                ) : null}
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

      {/* 3. LOG OUT BUTTON */}
      <View className="absolute bottom-10 left-8 right-8 mb-24">
           <TouchableOpacity 
             onPress={async () => await supabase.auth.signOut()} 
             className="bg-black py-6 rounded-full items-center active:opacity-80 shadow-lg"
           >
               <Text className="text-white font-bold text-sm tracking-widest uppercase">Log Out</Text>
           </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const MenuItem = ({ label }: { label: string }) => (
    <TouchableOpacity className="py-2 active:opacity-50 flex-row justify-between items-center">
        <Text className="text-xl font-bold text-gray-800 tracking-tight">{label}</Text>
        <Ionicons name="chevron-forward" size={20} color="gray" />
    </TouchableOpacity>
);