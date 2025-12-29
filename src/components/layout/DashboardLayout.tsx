import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from './Header';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <SafeAreaView className="flex-1 bg-dark-950" edges={['top']}>
      <Header />
      <View className="flex-1">
        {children}
      </View>
    </SafeAreaView>
  );
};
