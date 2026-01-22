import { useAuth } from '@clerk/clerk-expo';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useSegments } from 'expo-router';
import { Icon, Label, NativeTabs, VectorIcon } from 'expo-router/unstable-native-tabs';
import { useEffect } from 'react';
import { Platform } from 'react-native';


export default function TabLayout() {
    const { isSignedIn, isLoaded } = useAuth();
    const router = useRouter();
    const segments = useSegments();
    
    useEffect(() => {
      if (!isLoaded) return;
      const inAuthGroup = segments[0] === "(auth)";
    
      if (!isSignedIn && !inAuthGroup) {
        router.replace("/(auth)/sign-in");
      }
    }, [isSignedIn, isLoaded, segments]);
    
    if (!isLoaded || !isSignedIn) {
      return null;
    }

    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <Label>Home</Label>
                {Platform.select({
                    ios: <Icon sf="house.fill" />,
                    android: <Icon src={<VectorIcon family={MaterialCommunityIcons} name="home" />} />,
                })}
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="components">
                <Label>Components</Label>
                {Platform.select({
                    ios: <Icon sf="square.grid.2x2.fill" />,
                    android: <Icon src={<VectorIcon family={MaterialCommunityIcons} name="view-dashboard" />} />,
                })}
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="account">
                <Label>Account</Label>
                {Platform.select({
                    ios: <Icon sf="person.fill" />,
                    android: <Icon src={<VectorIcon family={MaterialCommunityIcons} name="account" />} />,
                })}
            </NativeTabs.Trigger>
        </NativeTabs>
    )
}