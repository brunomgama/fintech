import { supabase } from '@/lib/supabase';
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from 'expo-blur';
import { Link, useRouter } from "expo-router";
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const player = useVideoPlayer(
    require("@/assets/videos/signup_final.mp4"),
    (player) => {
      player.loop = true;
      player.muted = true;
      player.play();
    }
  );

  const onSignUpPress = async () => {
    setError("");
    setLoading(true);

    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email: emailAddress,
        password: password,
        options: {
          data: {
            firstName: firstName,
            lastName: lastName,
          }
        }
      });

      if (signUpError) throw signUpError;

      setPendingVerification(true);
    } catch (err: any) {
      setError(err.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  const onPressVerify = async () => {
    setError("");
    setLoading(true);

    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email: emailAddress,
        token: code,
        type: 'signup'
      });

      if (verifyError) throw verifyError;

      router.replace("/(app)");
      
    } catch (err: any) {
      setError(err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Background Video */}
      <VideoView 
        player={player} 
        style={{ width: "100%", height: "120%", position: "absolute" }} 
        contentFit="cover" 
        nativeControls={false}
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        className="flex-1 px-6"
      >
        
        {/* Render Form based on verification state */}
        {!pendingVerification ? (
          // --- STATE 1: SIGN UP FORM ---
          <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View className="mt-12 mb-4">
               <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-lg shadow-black">
                Start your journey today!
              </Text>
            </View>

            <BlurView intensity={30} tint="dark" className="w-full overflow-hidden rounded-3xl border border-white/20 px-6 py-6">
              
              <Text className="text-2xl font-semibold text-white mb-6">
                Create Account
              </Text>

              {/* Inputs */}
              <View className="space-y-3">
                
                {/* Name Inputs Row */}
                <View className="flex-row justify-between">
                  <View className="w-[48%]">
                    <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">First Name</Text>
                    <TextInput value={firstName} placeholder="Alex" placeholderTextColor="#9CA3AF" 
                    className="w-full h-12 mb-3 bg-white/10 rounded-xl px-4 text-white border border-white/10" onChangeText={setFirstName}/>
                  </View>
                  <View className="w-[48%]">
                    <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Last Name</Text>
                    <TextInput value={lastName} placeholder="Hamilton" placeholderTextColor="#9CA3AF" 
                    className="w-full h-12 mb-3 bg-white/10 rounded-xl px-4 text-white border border-white/10" onChangeText={setLastName}/>
                  </View>
                </View>

                <View>
                   <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Email</Text>
                   <TextInput autoCapitalize="none" value={emailAddress} placeholder="hello@example.com" placeholderTextColor="#9CA3AF" keyboardType="email-address" 
                   className="w-full h-12 mb-3 bg-white/10 rounded-xl px-4 text-white border border-white/10" onChangeText={setEmailAddress}/>
                </View>

                <View>
                  <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Password</Text>
                  <TextInput value={password} placeholder="••••••••" placeholderTextColor="#9CA3AF" secureTextEntry={true} 
                  className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10" onChangeText={setPassword} />
                </View>
              </View>

              {/* Error Message */}
              {error ? (<Text className="text-red-400 text-sm mb-4 text-center font-bold"> {error} </Text>) : null}
              
              {/* Sign Up Button */}
              <TouchableOpacity 
                onPress={onSignUpPress} 
                disabled={loading}
                className="w-full h-12 bg-[#6096B4] rounded-3xl justify-center items-center mt-2 mb-4"
              >
                <Text className="text-white font-bold text-lg shadow-lg">
                  {loading ? "Creating account..." : "Sign Up"}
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
          </ScrollView>
        ) : (
          // --- STATE 2: VERIFICATION FORM ---
          <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
            <View className="mt-12 mb-4">
               <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-lg shadow-black">
                Check your inbox
              </Text>
            </View>

             <BlurView intensity={30} tint="dark" className="w-full overflow-hidden rounded-3xl border border-white/20 px-6 py-6">
               
               <View className="items-center mb-6">
                  <Ionicons name="mail-open-outline" size={50} color="white" />
                  <Text className="text-white text-center mt-4 text-base opacity-80">
                    We sent a verification code to {"\n"}<Text className="font-bold">{emailAddress}</Text>
                  </Text>
               </View>

              <View>
                <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">Verification Code</Text>
                
                <TextInput value={code} placeholder="00000000" placeholderTextColor="#9CA3AF" keyboardType="number-pad" 
                maxLength={8} className="w-full h-14 mb-4 bg-white/10 rounded-xl px-4 text-white text-center text-2xl font-bold tracking-[8px] border border-white/10"onChangeText={setCode}/>

                {error ? (<Text className="text-red-400 text-sm mb-4 text-center font-bold"> {error} </Text>) : null}

                <TouchableOpacity onPress={onPressVerify} disabled={loading} className="w-full h-12 bg-[#6096B4] rounded-3xl justify-center items-center mt-4">
                  <Text className="text-white font-bold text-lg shadow-lg">
                    {loading ? "Verifying..." : "Verify Email"}
                  </Text>
                </TouchableOpacity>
              </View>
            </BlurView>
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}