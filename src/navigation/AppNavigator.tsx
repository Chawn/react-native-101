import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

export const AppNavigator = () => {
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    console.log('AppNavigator mounted');
    checkAuth();
  }, []);

  console.log('AppNavigator render:', { isAuthenticated, isLoading });

  if (isLoading) {
    console.log('Showing loading screen');
    return (
      <View
        className="flex-1 bg-dark-950 items-center justify-center"
        style={{ flex: 1, backgroundColor: '#0d0f1a', alignItems: 'center', justifyContent: 'center' }}
      >
        <ActivityIndicator size="large" color="#6366f1" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
