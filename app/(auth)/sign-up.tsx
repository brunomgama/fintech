import { useSignUp } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from 'expo-blur';
import { Link, useRouter } from "expo-router";
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  // Video Background Setup
  const player = useVideoPlayer(
    require("@/assets/videos/signup_final.mp4"),
    (player) => {
      player.loop = true;
      player.muted = true;
      player.play();
    }
  );

  const onSignUpPress = async () => {
    if (!isLoaded) return;

    try {
      await signUp.create({ emailAddress, password });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
      setError("");
    } catch (err: any) {
      setError(err.errors[0]?.message || "Sign up failed");
    }
  };

  const onPressVerify = async () => {
    if (!isLoaded) return;

    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({ code });

      if (completeSignUp.status === "complete") {
        await setActive({ session: completeSignUp.createdSessionId });
        router.replace("/(app)");
      }
    } catch (err: any) {
      setError(err.errors[0]?.message || "Verification failed");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Background Video */}
      <VideoView player={player} style={{ width: "100%", height: "120%", position: "absolute" }} contentFit="cover" nativeControls={false}/>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 px-6">
        
        {/* Render Form based on verification state */}
        {!pendingVerification ? (
          // --- STATE 1: SIGN UP FORM ---
          <>
            {/* Header */}
            <View className="mt-24 mb-4">
               <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-lg shadow-black">
                Start your journey today!
              </Text>
            </View>

            <View className="flex-1 justify-center pb-10">
              <BlurView intensity={30} tint="dark" className="w-full overflow-hidden rounded-3xl border border-white/20 px-6 py-6">
                
                <Text className="text-2xl font-semibold text-white mb-6">
                  Create Account
                </Text>

                {/* Inputs */}
                <View className="space-y-4">
                  <View>
                     <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Email</Text>
                     <TextInput autoCapitalize="none" value={emailAddress} placeholder="hello@example.com" placeholderTextColor="#9CA3AF" keyboardType="email-address" 
                        className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10" 
                        onChangeText={setEmailAddress}/>
                  </View>

                  <View>
                    <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Password</Text>
                    <TextInput value={password} placeholder="••••••••" placeholderTextColor="#9CA3AF" secureTextEntry={true} 
                      className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10" 
                      onChangeText={setPassword} />
                  </View>
                </View>

                {/* Error Message */}
                {error ? (<Text className="text-red-400 text-sm mb-4 text-center font-bold"> {error} </Text>) : null}
                
                {/* Sign Up Button */}
                <TouchableOpacity onPress={onSignUpPress} className="w-full h-12 bg-[#6096B4] rounded-3xl justify-center items-center mt-2 mb-4">
                  <Text className="text-white font-bold text-lg shadow-lg">
                    Sign Up
                  </Text>
                </TouchableOpacity>
                
                {/* Footer */}
                <View className="flex-row items-center justify-center mt-4">
                  <Text className="text-gray-300 mr-1">Already have an account?</Text>
                  <Link href="/sign-in">
                    <Text className="text-white font-bold underline">Sign in</Text>
                  </Link>
                </View>
              </BlurView>
            </View>
          </>
        ) : (
          // --- STATE 2: VERIFICATION FORM ---
          <>
            <View className="mt-24 mb-4">
               <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-lg shadow-black">
                Check your inbox
              </Text>
            </View>

            <View className="flex-1 justify-center pb-10">
               <BlurView intensity={30} tint="dark" className="w-full overflow-hidden rounded-3xl border border-white/20 px-6 py-6">
                 
                 <View className="items-center mb-6">
                    <Ionicons name="mail-open-outline" size={50} color="white" />
                    <Text className="text-white text-center mt-4 text-base opacity-80">
                      We sent a verification code to {"\n"}<Text className="font-bold">{emailAddress}</Text>
                    </Text>
                 </View>

                <View>
                  <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Verification Code</Text>
                  <TextInput value={code} placeholder="000000" placeholderTextColor="#9CA3AF" keyboardType="number-pad" maxLength={6}
                    className="w-full h-14 mb-4 bg-white/10 rounded-xl px-4 text-white text-center text-2xl font-bold tracking-[10px] border border-white/10"
                    onChangeText={setCode}/>

                  {error ? (<Text className="text-red-400 text-sm mb-4 text-center font-bold"> {error} </Text>) : null}

                  <TouchableOpacity onPress={onPressVerify} className="w-full h-12 bg-[#6096B4] rounded-3xl justify-center items-center mt-4">
                    <Text className="text-white font-bold text-lg shadow-lg">
                      Verify Email
                    </Text>
                  </TouchableOpacity>
                </View>
              </BlurView>
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}