import { Tabs } from 'expo-router';
import { View, Text, useColorScheme, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type TabIconProps = {
  focused: boolean;
  icon: string;
  title: string;
};

const TabIcon = ({ focused, icon, title }: TabIconProps) => {
  const IconComponent = Ionicons;
  
  if (focused) {
    return (
      <View className="flex-row items-center justify-center flex-1 min-w-[112px] h-12 rounded-full bg-blue-500">
        <IconComponent name={icon} size={24} color="#ffffff" />
        <Text className="text-white text-base font-semibold ml-2">
          {title}
        </Text>
      </View>
    );
  }
  
  return (
    <View className="w-full h-full justify-center items-center rounded-full">
      <IconComponent name={`${icon}-outline`} size={24} color="#A8A5B0" />
    </View>
  );
};

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Calculate tab bar height based on platform
  const tabBarHeight = Platform.OS === 'ios' ? 90 : 80;

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: isDark ? '#1A1A1A' : '#FFFFFF',
          borderTopWidth: 0,
          height: tabBarHeight,
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
          paddingTop: 8,
          elevation: 0,
          shadowOpacity: 0,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
        },
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#9CA3AF',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="home" title="Home" />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="search" title="Explore" />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="bookmark" title="Saved" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="person" title="Profile" />
          ),
        }}
      />
    </Tabs>
  );
}
