import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack 
      screenOptions={{ headerShown: false, animation: 'fade_from_bottom', animationDuration: 300, gestureEnabled: true, gestureDirection: 'horizontal'}}>
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
    </Stack>
  );
}