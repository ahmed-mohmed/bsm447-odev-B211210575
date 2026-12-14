import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ListeScreen from '../screens/ListeScreen';
import KaydedilenlerScreen from '../screens/KaydedilenlerScreen';
import DetayScreen from '../screens/DetayScreen';
import { RootStackParamList, TabParamList } from '../types/recipe';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleStyle: { fontWeight: '700', color: '#111827' },
        tabBarActiveTintColor: '#EA580C',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB',
        },
        tabBarIcon: ({ focused, color, size }) => {
          const iconName =
            route.name === 'Liste'
              ? focused
                ? 'restaurant'
                : 'restaurant-outline'
              : focused
                ? 'bookmark'
                : 'bookmark-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{ title: 'Tarifler' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#EA580C',
          headerTitleStyle: { fontWeight: '700', color: '#111827' },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayScreen}
          options={{ title: 'Tarif Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
