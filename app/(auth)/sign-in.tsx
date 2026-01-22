import { useOAuth, useSignIn } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import { BlurView } from 'expo-blur'
import * as Linking from 'expo-linking'
import { Link, useRouter } from 'expo-router'
import { useVideoPlayer, VideoView } from 'expo-video'
import * as WebBrowser from 'expo-web-browser'
import React from 'react'
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

// Required for Clerk OAuth to work correctly on mobile
export const useWarmUpBrowser = () => {
  React.useEffect(() => {
    void WebBrowser.warmUpAsync()
    return () => {
      void WebBrowser.coolDownAsync()
    }
  }, [])
}

WebBrowser.maybeCompleteAuthSession()

export default function Page() {
  useWarmUpBrowser()
  const { signIn, setActive, isLoaded } = useSignIn()
  const router = useRouter()

  // State for Email/Password
  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')

  // Setup OAuth (Google)
  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' })

  const player = useVideoPlayer(
    require("@/assets/videos/intro_final.mp4"),
    (player) => {
      player.loop = true;
      player.muted = true;
      player.play();
    }
  );

  // --- Email/Password Sign In Handler ---
  const onSignInPress = async () => {
    if (!isLoaded) return

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      })

      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId })
        router.replace('/(app)') // Verify this matches your folder name (app vs apps)
      } else {
        // Use JSON.stringify for better error visibility in logs
        console.error(JSON.stringify(signInAttempt, null, 2))
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2))
    }
  }

  // --- Google Sign In Handler ---
  const onGoogleSignInPress = React.useCallback(async () => {
    try {
      const { createdSessionId, signIn, signUp, setActive } = await startOAuthFlow({
        redirectUrl: Linking.createURL('/dashboard', { scheme: 'myapp' }),
      })

      if (createdSessionId) {
        setActive!({ session: createdSessionId })
        router.replace('/(app)')
      } else {
        // Use signIn or signUp for next steps such as MFA
      }
    } catch (err) {
      console.error('OAuth error', err)
    }
  }, [])

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Background Video */}
      <VideoView
        player={player}
        style={{ width: "100%", height: "120%", position: "absolute" }}
        contentFit="cover"
        nativeControls={false}
      />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 px-6">
        {/* TOP SECTION: Header Text */}
        <View className="mt-24 mb-4">
          <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-lg shadow-black">
            Ready to change the way you manage your money!
          </Text>
        </View>

        {/* MIDDLE SECTION: Card */}
        <View className="flex-1 justify-center pb-10">
          <BlurView intensity={30} tint="dark" className="w-full overflow-hidden rounded-3xl border border-white/20 px-6 py-6">
            
            {/* Inputs */}
            <View className="space-y-4">
              <View>
                <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">
                  Email
                </Text>
                <TextInput
                  placeholder="hello@example.com"
                  placeholderTextColor="#9CA3AF"
                  className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  // CONNECTED STATE
                  value={emailAddress}
                  onChangeText={setEmailAddress}
                />
              </View>

              <View>
                <Text className="text-white/80 mb-2 ml-1 text-sm font-medium">
                  Password
                </Text>
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="#9CA3AF"
                  className="w-full h-12 mb-4 bg-white/10 rounded-xl px-4 text-white border border-white/10"
                  secureTextEntry
                  // CONNECTED STATE
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
            </View>

            {/* Log In Button */}
            <TouchableOpacity 
              onPress={onSignInPress} 
              className="w-full h-12 bg-[#6096B4] rounded-3xl justify-center items-center mt-6"
            >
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
            <TouchableOpacity 
              onPress={onGoogleSignInPress}
              className="w-full h-12 bg-white/10 border border-white/20 rounded-3xl flex-row justify-center items-center space-x-2"
            >
              <Ionicons name="logo-google" size={20} color="white" style={{ marginRight: 8 }} />
              <Text className="text-white font-medium text-base">Google</Text>
            </TouchableOpacity>

            {/* Footer / Sign Up Link */}
            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-300">Don't have an account? </Text>
              <Link href="/sign-up" className="text-white font-bold underline">
                Sign Up
              </Link>
            </View>
          </BlurView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}