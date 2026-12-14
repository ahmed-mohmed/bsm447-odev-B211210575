import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SavedRecipesProvider } from './src/context/SavedRecipesContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedRecipesProvider>
        <AppNavigator />
        <StatusBar style="dark" />
      </SavedRecipesProvider>
    </SafeAreaProvider>
  );
}
