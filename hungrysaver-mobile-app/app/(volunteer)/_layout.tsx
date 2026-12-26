import React from 'react';
import { Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { 
  Home, 
  Gift, 
  Users, 
  ClipboardCheck, 
  CheckCircle2, 
  Settings 
} from 'lucide-react-native';

export default function VolunteerLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: Platform.OS === 'android' ? 68 : 64,
          paddingBottom: Platform.OS === 'android' ? 12 : 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="available"
        options={{
          title: 'Pickups',
          tabBarIcon: ({ color, size }) => <Gift size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="community-tasks"
        options={{
          title: 'Verify',
          tabBarIcon: ({ color, size }) => <Users size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="my-tasks"
        options={{
          title: 'Active',
          tabBarIcon: ({ color, size }) => <ClipboardCheck size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="completed"
        options={{
          title: 'Done',
          tabBarIcon: ({ color, size }) => <CheckCircle2 size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Settings size={size - 2} color={color} />,
        }}
      />
    </Tabs>
  );
}
