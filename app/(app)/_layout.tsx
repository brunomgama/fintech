import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Icon, Label, NativeTabs, VectorIcon } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function TabLayout() {
    const { session, loading } = useAuth();

    if (loading) return null;
    
    if (!session) return null;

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