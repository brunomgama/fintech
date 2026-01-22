import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Link } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  const player = useVideoPlayer(
    require("@/assets/videos/intro_final.mp4"),
    (player) => {
      player.loop = true;
      player.muted = true;
      player.play();
    }
  );

  return (
    <View className="flex-1 bg-black">
      {/* Background Video */}
      <VideoView player={player} style={{ width: "100%", height: "100%", position: "absolute" }} contentFit="cover" nativeControls={false}/>

      {/* Dark Overlay */}
      <View className="absolute inset-0 bg-black/50" />

      {/* Content Container */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 px-6">
        
        {/* TOP SECTION: Header Text */}
        <View className="mt-24 mb-4">
          <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-lg shadow-black">
            Ready to change the way you manage your money!
          </Text>
        </View>

        {/* MIDDLE SECTION: Card */}
        {/* flex-1 justify-center ensures this fills the remaining space and centers the card vertically */}
        <View className="flex-1 justify-center pb-10">
          <BlurView intensity={30} tint="dark" className="w-full overflow-hidden rounded-3xl border border-white/20 px-6 py-6">
            {/* Inputs */}
            <View className="space-y-4">
              <View>
                <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">
                  Email
                </Text>
                <TextInput placeholder="hello@example.com" placeholderTextColor="#9CA3AF"
                  className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10"
                  keyboardType="email-address" autoCapitalize="none" />
              </View>

              <View>
                <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">
                  Password
                </Text>
                <TextInput placeholder="••••••••" placeholderTextColor="#9CA3AF"
                  className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10" secureTextEntry/>
              </View>
            </View>

            {/* Log In Button */}
            <TouchableOpacity className="w-full h-12 bg-[#6096B4] rounded-3xl justify-center items-center mt-6">
              <Text className="text-white font-bold text-lg shadow-lg">Log In</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center my-6">
              <View className="flex-1 h-[1px] bg-white/20" />
              <Text className="text-white/60 mx-4 text-xs uppercase">
                Or continue with
              </Text>
              <View className="flex-1 h-[1px] bg-white/20" />
            </View>

            {/* Google Button */}
            <TouchableOpacity className="w-full h-12 bg-white/10 border border-white/20 rounded-3xl flex-row justify-center items-center space-x-2">
              <Ionicons name="logo-google" size={20} color="white" style={{ marginRight: 8 }}/>
              <Text className="text-white font-medium text-base">Google</Text>
            </TouchableOpacity>

            {/* Footer / Sign Up Link */}
            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-300">Don't have an account? </Text>
              <Link href="/signup" className="text-white font-bold underline">
                Sign Up
              </Link>
            </View>
          </BlurView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}